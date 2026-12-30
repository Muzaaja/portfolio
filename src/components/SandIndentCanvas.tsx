"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useMotion } from "@/context/MotionContext";

export type SandIndentAccent = "sage" | "sand";

export interface SandIndentCanvasProps {
  /** Brush indentation radius in CSS pixels. Default: 40 */
  indentRadius?: number;
  /** Maximum indentation depth intensity (0.2..1.0). Default: 0.9 */
  indentDepth?: number;
  /** Self-healing relaxation factor per frame (lower = slower healing). Default: 0.0085 */
  healSpeed?: number;
  /** Crisp sand grain visibility inside/along active indentations (0% at idle). Default: 0.72 */
  grainOpacity?: number;
  /** Subtle warm sand or sage mineral tint. Default: "sand" */
  accentTint?: SandIndentAccent;
  className?: string;
}

interface SandSpeck {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  alpha: number;
  settled: boolean;
  color: string;
}

const ACCENT_RGB: Record<SandIndentAccent, [number, number, number]> = {
  sage: [167, 215, 150], // #A7D796
  sand: [212, 196, 166], // warm coastal sand #D4C4A6
};

/**
 * Generates a crisp, high-density 160x160 1:1 pixel sand-grain tile (no blurry upscaling)
 * with realistic light mineral grains, mid sand tones, and dark micro-pores.
 */
function createCrispSandTile(accent: SandIndentAccent): HTMLCanvasElement {
  const size = 160;
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const tctx = tile.getContext("2d");
  if (!tctx) return tile;

  const img = tctx.createImageData(size, size);
  const data = img.data;
  const [ar, ag, ab] = ACCENT_RGB[accent];

  let seed = 772913 + accent.charCodeAt(0) * 97;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < size * size; i++) {
    const n = rand();
    const idx = i * 4;
    if (n > 0.72) {
      // Crisp bright mineral sand grain
      const bright = (n - 0.72) / 0.28;
      const pick = rand();
      if (pick > 0.55) {
        data[idx] = ar;
        data[idx + 1] = ag;
        data[idx + 2] = ab;
      } else if (pick > 0.2) {
        data[idx] = 238;
        data[idx + 1] = 242;
        data[idx + 2] = 234;
      } else {
        data[idx] = 167;
        data[idx + 1] = 215;
        data[idx + 2] = 150;
      }
      data[idx + 3] = Math.round(95 + bright * 160);
    } else if (n < 0.34) {
      // Crisp dark sand shadow pore (gives genuine crunchy granular depth!)
      const dark = (0.34 - n) / 0.34;
      data[idx] = 4;
      data[idx + 1] = 9;
      data[idx + 2] = 6;
      data[idx + 3] = Math.round(80 + dark * 170);
    } else {
      data[idx + 3] = 0;
    }
  }

  tctx.putImageData(img, 0, 0);
  return tile;
}

/**
 * Continuous Viewport Self-Healing Sand Indentation Canvas
 *
 * - Single seamless fixed canvas behind About, Experience, Works, and Contact — ZERO clipping across section borders.
 * - 100% clean/transparent when idle (zero static noise, 0% idle CPU).
 * - Carves realistic 3D recessed grooves with raised crunchy sand berms on both lips,
 *   crisp 1:1 HiDPI sand grain texture inside/along grooves, and physical kicked-up sand grains
 *   that tumble and settle along the carved edges before slowly self-healing over ~3.5–4.5 seconds.
 */
export function SandIndentCanvas({
  indentRadius = 40,
  indentDepth = 0.9,
  healSpeed = 0.0085,
  grainOpacity = 0.72,
  accentTint = "sand",
  className,
}: SandIndentCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isMotionEnabled } = useMotion();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isDisabled = reducedMotion || !isMotionEnabled;

  useEffect(() => {
    if (isDisabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grainTile = createCrispSandTile(accentTint);
    const [ar, ag, ab] = ACCENT_RGB[accentTint];

    // Offscreen 1: Height/indent shading canvas (scale ~0.32 for smooth 3D furrow relief)
    const simCanvas = document.createElement("canvas");
    const simCtx = simCanvas.getContext("2d");

    // Offscreen 2: Depth mask for clipping 1:1 crisp sand grains strictly to active grooves & berms
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");

    // Offscreen 3: Full-resolution 1:1 crisp grain composite buffer (NO 0.5x blur!)
    const crispGrainCanvas = document.createElement("canvas");
    const crispGrainCtx = crispGrainCanvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let simW = 1;
    let simH = 1;
    let simScale = 0.3;
    let depthA = new Float32Array(1);
    let depthB = new Float32Array(1);
    let edgeNoise = new Float32Array(1);
    let shadeImageData: ImageData | null = null;
    let maskImageData: ImageData | null = null;
    let grainPattern: CanvasPattern | null = null;

    const specks: SandSpeck[] = [];
    const MAX_SPECKS = 360;
    const SPECK_COLORS = [
      `rgba(${ar}, ${ag}, ${ab},`,
      "rgba(242, 245, 240,",
      "rgba(167, 215, 150,",
      "rgba(9, 17, 13,",
    ];

    const buildEdgeNoise = (w: number, h: number) => {
      const arr = new Float32Array(w * h);
      let s = 88421;
      for (let i = 0; i < arr.length; i++) {
        s = (s * 1664525 + 1013904223) >>> 0;
        arr[i] = s / 4294967296;
      }
      return arr;
    };

    const syncSize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Full CSS-pixel 1:1 grain layer so individual sand grains stay razor-sharp
      crispGrainCanvas.width = width;
      crispGrainCanvas.height = height;
      grainPattern = crispGrainCtx ? crispGrainCtx.createPattern(grainTile, "repeat") : null;

      // Simulation grid (~0.30 scale, capped cleanly at 380px wide for locked 60fps)
      simScale = Math.min(0.32, 380 / Math.max(width, 1));
      simW = Math.max(64, Math.round(width * simScale));
      simH = Math.max(64, Math.round(height * simScale));

      simCanvas.width = simW;
      simCanvas.height = simH;
      maskCanvas.width = simW;
      maskCanvas.height = simH;

      depthA = new Float32Array(simW * simH);
      depthB = new Float32Array(simW * simH);
      edgeNoise = buildEdgeNoise(simW, simH);
      shadeImageData = simCtx ? simCtx.createImageData(simW, simH) : null;
      maskImageData = maskCtx ? maskCtx.createImageData(simW, simH) : null;

      ctx.clearRect(0, 0, width, height);
    };

    syncSize();

    let lastX: number | null = null;
    let lastY: number | null = null;
    let lastScrollY = window.scrollY;
    let isPointerDown = false;
    let rafId = 0;
    let activeField = false;

    const clampedHeal = Math.max(0.004, Math.min(0.04, healSpeed));
    const decayFactor = 1 - clampedHeal;
    const clampedDepth = Math.max(0.25, Math.min(1, indentDepth));
    const clampedGrainOpacity = Math.max(0, Math.min(1, grainOpacity));
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const effectiveRadiusCss = isCoarsePointer ? indentRadius * 0.85 : indentRadius;

    // Shift carved sand heightfield + settled specks vertically when user scrolls so grooves stay anchored to page!
    const onScroll = () => {
      const currentY = window.scrollY;
      const deltaCss = currentY - lastScrollY;
      lastScrollY = currentY;
      if (!activeField && specks.length === 0) return;

      // Shift settled/active specks vertically by exact scroll delta
      for (let i = specks.length - 1; i >= 0; i--) {
        specks[i].y -= deltaCss;
        if (specks[i].y < -60 || specks[i].y > height + 60) {
          specks.splice(i, 1);
        }
      }

      // Shift simulation heightfield rows cleanly by deltaSim
      const shiftRows = Math.round(deltaCss * simScale);
      if (shiftRows !== 0 && activeField) {
        if (Math.abs(shiftRows) >= simH) {
          depthA.fill(0);
        } else if (shiftRows > 0) {
          // Scrolled down -> move existing grooves upward
          depthA.copyWithin(0, shiftRows * simW);
          depthA.fill(0, (simH - shiftRows) * simW);
        } else {
          // Scrolled up -> move existing grooves downward
          const absShift = -shiftRows;
          depthA.copyWithin(absShift * simW, 0, (simH - absShift) * simW);
          depthA.fill(0, 0, absShift * simW);
        }
      }
    };

    const spawnKickedSand = (x: number, y: number, dx: number, dy: number) => {
      const speed = Math.hypot(dx, dy);
      const nx = speed > 0.01 ? dx / speed : 0;
      const ny = speed > 0.01 ? dy / speed : 0;
      const px = -ny;
      const py = nx;

      const count = isCoarsePointer
        ? Math.min(3, Math.max(1, Math.floor(speed / 10)))
        : Math.min(7, Math.max(2, Math.floor(speed / 5)));

      for (let i = 0; i < count; i++) {
        if (specks.length >= MAX_SPECKS) specks.shift();

        // Kick grains mostly outward onto the left/right raised sand berms of the groove
        const side = Math.random() > 0.5 ? 1 : -1;
        const rimOffset = (effectiveRadiusCss * (0.42 + Math.random() * 0.58)) * side;
        const pushOut = 0.65 + Math.random() * 2.1;
        const forwardCarry = Math.min(2.4, speed * 0.1) * (0.3 + Math.random() * 0.7);
        const maxLife = 150 + Math.random() * 140; // ~2.5s..4.8s slow sand settle & fade

        specks.push({
          x: x + px * (rimOffset * 0.65) + (Math.random() - 0.5) * 10,
          y: y + py * (rimOffset * 0.65) + (Math.random() - 0.5) * 10,
          vx: px * side * pushOut + nx * forwardCarry + (Math.random() - 0.5) * 0.8,
          vy: py * side * pushOut + ny * forwardCarry + (Math.random() - 0.5) * 0.8,
          size: 0.9 + Math.random() * 1.45,
          life: maxLife,
          maxLife,
          alpha: 0.35 + Math.random() * 0.42,
          settled: false,
          color: SPECK_COLORS[Math.floor(Math.random() * SPECK_COLORS.length)],
        });
      }
    };

    const indentAt = (cssX: number, cssY: number, multiplier = 1) => {
      const cx = cssX * simScale;
      const cy = cssY * simScale;
      const rad = Math.max(4, effectiveRadiusCss * simScale);
      const radSq = rad * rad;

      const minX = Math.max(1, Math.floor(cx - rad - 1));
      const maxX = Math.min(simW - 2, Math.ceil(cx + rad + 1));
      const minY = Math.max(1, Math.floor(cy - rad - 1));
      const maxY = Math.min(simH - 2, Math.ceil(cy + rad + 1));

      for (let y = minY; y <= maxY; y++) {
        const dy = y - cy;
        const row = y * simW;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          const distSq = dx * dx + dy * dy;
          if (distSq >= radSq) continue;

          const idx = row + x;
          const distNorm = Math.sqrt(distSq) / rad;
          // Strongly broken granular edge so the groove looks genuinely carved in loose sand
          const jitter = 0.72 + edgeNoise[idx] * 0.56;
          const falloff = Math.pow(Math.max(0, 1 - distNorm * jitter), 1.4);
          const next = depthA[idx] + falloff * clampedDepth * multiplier * 0.58;
          depthA[idx] = next > 1 ? 1 : next;
        }
      }

      activeField = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      lastX = e.clientX;
      lastY = e.clientY;
      indentAt(e.clientX, e.clientY, 1.15);
      spawnKickedSand(e.clientX, e.clientY, 4, 4);
    };

    const onPointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 1.5) return;

      const spacing = Math.max(6, effectiveRadiusCss * 0.3);
      const steps = Math.min(10, Math.max(1, Math.ceil(dist / spacing)));
      const pressBoost = isPointerDown ? 1.12 : 0.94;

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const ix = lastX + dx * t;
        const iy = lastY + dy * t;
        indentAt(ix, iy, pressBoost);
      }
      spawnKickedSand(x, y, dx, dy);

      lastX = x;
      lastY = y;
    };

    const onPointerUp = () => {
      isPointerDown = false;
    };

    const onPointerLeave = () => {
      isPointerDown = false;
      lastX = null;
      lastY = null;
    };

    const tick = () => {
      rafId = 0;
      if (!simCtx || !maskCtx || !shadeImageData || !maskImageData) return;

      const sData = shadeImageData.data;
      const mData = maskImageData.data;
      let maxDepth = 0;

      // 1) Slow, organic self-healing diffusion (gentler 0.16 neighbor smoothing keeps crisp sandy ridges longer)
      for (let y = 1; y < simH - 1; y++) {
        const row = y * simW;
        for (let x = 1; x < simW - 1; x++) {
          const i = row + x;

          const c = depthA[i];
          const l = depthA[i - 1];
          const r = depthA[i + 1];
          const u = depthA[i - simW];
          const d = depthA[i + simW];

          const avg = (l + r + u + d) * 0.25;
          let next = (c * 0.84 + avg * 0.16) * decayFactor;

          if (next < 0.002) {
            next = 0;
          } else if (next > maxDepth) {
            maxDepth = next;
          }

          depthB[i] = next;

          const pIdx = i * 4;
          if (next <= 0.003) {
            sData[pIdx + 3] = 0;
            mData[pIdx + 3] = 0;
            continue;
          }

          // Directional lighting + granular rim berm emphasis
          const gx = r - l;
          const gy = d - u;
          const slope = gx * 0.707 + gy * 0.707;
          const slopeMag = Math.hypot(gx, gy);
          const noise = edgeNoise[i];

          // Concentrate crisp sand grain strongly along both raised berms + groove floor
          const grainMask = Math.min(1, slopeMag * 3.8 + next * 0.92);
          mData[pIdx] = 255;
          mData[pIdx + 1] = 255;
          mData[pIdx + 2] = 255;
          mData[pIdx + 3] = Math.min(255, Math.round(grainMask * 255));

          if (slope < -0.018) {
            // Sunlit lower-right pushed-up sand berm (#D4C4A6 / #A7D796)
            const rim = Math.min(1, -slope * 3.4);
            sData[pIdx] = Math.round(ar + rim * 26);
            sData[pIdx + 1] = Math.round(ag + rim * 24);
            sData[pIdx + 2] = Math.round(ab + rim * 26);
            sData[pIdx + 3] = Math.min(125, Math.round((rim * 0.44 + next * 0.1) * 255));
          } else {
            // Deep recessed sand furrow shadow (#060C09 .. #0D1812)
            const wallShadow = Math.min(1, Math.max(0, slope * 2.8));
            const darkness = Math.min(1, next * 0.68 + wallShadow * 0.48);
            sData[pIdx] = Math.round(6 + noise * 7);
            sData[pIdx + 1] = Math.round(12 + noise * 11);
            sData[pIdx + 2] = Math.round(9 + noise * 8);
            sData[pIdx + 3] = Math.min(195, Math.round(darkness * 225));
          }
        }
      }

      const tmp = depthA;
      depthA = depthB;
      depthB = tmp;

      // 2) Clear main canvas (100% clean transparent idle)
      ctx.clearRect(0, 0, width, height);

      if (maxDepth >= 0.004) {
        // Draw recessed 3D groove shadow + rim lip
        simCtx.putImageData(shadeImageData, 0, 0);
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(simCanvas, 0, 0, width, height);
        ctx.restore();

        // 3) Composite razor-sharp 1:1 HiDPI sand grains clipped strictly to active grooves & berms
        if (crispGrainCtx && grainPattern && clampedGrainOpacity > 0) {
          maskCtx.putImageData(maskImageData, 0, 0);

          crispGrainCtx.globalCompositeOperation = "source-over";
          crispGrainCtx.clearRect(0, 0, width, height);
          crispGrainCtx.drawImage(maskCanvas, 0, 0, width, height);

          crispGrainCtx.globalCompositeOperation = "source-in";
          // Anchor grain pattern to page scrollY so grains never swim during scroll!
          crispGrainCtx.save();
          const scrollModY = -(window.scrollY % 160);
          crispGrainCtx.translate(0, scrollModY);
          crispGrainCtx.fillStyle = grainPattern;
          crispGrainCtx.fillRect(0, -scrollModY, width, height + 160);
          crispGrainCtx.restore();

          ctx.save();
          ctx.globalAlpha = clampedGrainOpacity;
          ctx.drawImage(crispGrainCanvas, 0, 0, width, height);
          ctx.restore();
        }
      } else {
        depthA.fill(0);
        depthB.fill(0);
        activeField = false;
      }

      // 4) Update & draw physical kicked-up sand grains that tumble onto the groove rims & slowly fade
      for (let i = specks.length - 1; i >= 0; i--) {
        const sp = specks[i];
        sp.life -= 1;
        if (sp.life <= 0) {
          specks.splice(i, 1);
          continue;
        }

        if (!sp.settled) {
          sp.vx *= 0.86;
          sp.vy *= 0.86;
          sp.x += sp.vx;
          sp.y += sp.vy;
          if (Math.abs(sp.vx) + Math.abs(sp.vy) < 0.08) {
            sp.settled = true;
          }
        }

        const progress = sp.life / sp.maxLife;
        const a = sp.alpha * Math.min(1, progress * 1.4) * progress;
        ctx.fillStyle = `${sp.color} ${a.toFixed(3)})`;
        ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
      }

      // 5) Auto-sleep at 0% CPU when both heightfield and settled sand specks have completely healed
      if (maxDepth >= 0.004 || specks.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncSize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncSize);
    };
  }, [indentRadius, indentDepth, healSpeed, grainOpacity, accentTint, isDisabled]);

  if (isDisabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[5] h-full w-full",
        className
      )}
    />
  );
}

export default SandIndentCanvas;
