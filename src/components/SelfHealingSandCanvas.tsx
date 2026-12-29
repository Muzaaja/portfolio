"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface SelfHealingSandCanvasProps {
  /** Relaxation decay factor per frame (higher = faster self-healing). Default: 0.025 */
  healSpeed?: number;
  /** Carve brush radius in CSS pixels. Default: 36 */
  carveRadius?: number;
  /** Subtle base micro-sand grain opacity at rest (rises gently inside carved grooves). Default: 0.06 */
  grainOpacity?: number;
  className?: string;
}

/**
 * Generates a lightweight seamless 128x128 pre-rendered micro-sand grain tile
 * for the calm Matte Evergreen (#111C16) resting surface.
 */
function createSandGrainTile(baseOpacity: number): HTMLCanvasElement {
  const size = 128;
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const tctx = tile.getContext("2d");
  if (!tctx) return tile;

  const img = tctx.createImageData(size, size);
  const data = img.data;
  let seed = 133791;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const maxAlpha = Math.max(4, Math.min(48, Math.round(baseOpacity * 255)));

  for (let i = 0; i < size * size; i++) {
    const n = rand();
    const idx = i * 4;
    if (n > 0.56) {
      // Soft sage-white mineral highlight speck
      data[idx] = 220;
      data[idx + 1] = 235;
      data[idx + 2] = 222;
      data[idx + 3] = Math.round((n - 0.56) * 2.2 * maxAlpha);
    } else if (n < 0.24) {
      // Soft micro-trough dark grain
      data[idx] = 6;
      data[idx + 1] = 12;
      data[idx + 2] = 9;
      data[idx + 3] = Math.round((0.24 - n) * 3.2 * maxAlpha);
    } else {
      data[idx + 3] = 0;
    }
  }

  tctx.putImageData(img, 0, 0);
  return tile;
}

/**
 * Self-Healing Sand Background Canvas
 *
 * - Resting state: smooth Matte Evergreen (#111C16) surface with whisper-fine micro-sand grain.
 * - Carve state: pointer sweeps carve an organic granular furrow into an offscreen height/carve
 *   field (scale ~0.25–0.32), revealing inner dark-evergreen depth (#1B2E24) and subtle sage
 *   rim highlights (#A7D796) with broken granular edges.
 * - Self-heal state: neighbor diffusion + exponential relaxation smoothly closes grooves inward
 *   over ~1.2s–2.4s, then auto-sleeps rAF at 0% CPU once maxCarve < 0.005.
 */
export function SelfHealingSandCanvas({
  healSpeed = 0.025,
  carveRadius = 36,
  grainOpacity = 0.06,
  className,
}: SelfHealingSandCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grainTile = createSandGrainTile(grainOpacity);
    let grainPattern = ctx.createPattern(grainTile, "repeat");

    // Offscreen low-res simulation canvas for smooth heightfield carving & diffusion
    const simCanvas = document.createElement("canvas");
    const simCtx = simCanvas.getContext("2d");

    let width = parent.clientWidth;
    let height = parent.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let simW = 1;
    let simH = 1;
    let simScale = 0.28;
    let carveA = new Float32Array(1);
    let carveB = new Float32Array(1);
    let grainNoise = new Float32Array(1);
    let simImageData: ImageData | null = null;

    const buildNoiseField = (w: number, h: number) => {
      const arr = new Float32Array(w * h);
      let s = 42917;
      for (let i = 0; i < arr.length; i++) {
        s = (s * 1664525 + 1013904223) >>> 0;
        arr[i] = s / 4294967296;
      }
      return arr;
    };

    const drawRestingSurface = () => {
      ctx.clearRect(0, 0, width, height);
      if (grainPattern) {
        ctx.fillStyle = grainPattern;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const syncSize = () => {
      width = Math.max(1, parent.clientWidth);
      height = Math.max(1, parent.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grainPattern = ctx.createPattern(grainTile, "repeat");

      // Cap simulation resolution cleanly (~0.25–0.32 scale, max 340px wide) for locked 60fps diffusion
      const targetScale = width > 1100 ? 0.26 : 0.3;
      simScale = Math.min(targetScale, 340 / Math.max(width, 1));
      simW = Math.max(48, Math.round(width * simScale));
      simH = Math.max(48, Math.round(height * simScale));

      simCanvas.width = simW;
      simCanvas.height = simH;
      carveA = new Float32Array(simW * simH);
      carveB = new Float32Array(simW * simH);
      grainNoise = buildNoiseField(simW, simH);
      simImageData = simCtx ? simCtx.createImageData(simW, simH) : null;

      drawRestingSurface();
    };

    syncSize();

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
    });
    resizeObserver.observe(parent);

    // For prefers-reduced-motion: show clean static micro-sand surface only
    if (reducedMotion) {
      return () => {
        resizeObserver.disconnect();
      };
    }

    let lastX: number | null = null;
    let lastY: number | null = null;
    let rafId = 0;
    let hasActiveCarve = false;

    const clampedHeal = Math.max(0.008, Math.min(0.08, healSpeed));
    const decayMultiplier = 1 - clampedHeal;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const effectiveRadiusCss = isCoarsePointer ? carveRadius * 0.85 : carveRadius;

    const carveAt = (cssX: number, cssY: number, strength = 0.85) => {
      const cx = cssX * simScale;
      const cy = cssY * simScale;
      const rad = Math.max(3.5, effectiveRadiusCss * simScale);
      const radSq = rad * rad;

      const minX = Math.max(1, Math.floor(cx - rad - 1));
      const maxX = Math.min(simW - 2, Math.ceil(cx + rad + 1));
      const minY = Math.max(1, Math.floor(cy - rad - 1));
      const maxY = Math.min(simH - 2, Math.ceil(cy + rad + 1));

      for (let y = minY; y <= maxY; y++) {
        const dy = y - cy;
        const rowOffset = y * simW;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          const distSq = dx * dx + dy * dy;
          if (distSq >= radSq) continue;

          const idx = rowOffset + x;
          const distNorm = Math.sqrt(distSq) / rad; // 0 at center -> 1 at rim
          // Organic broken granular edge using precomputed sand-grain noise
          const edgeNoise = 0.72 + grainNoise[idx] * 0.56;
          const falloff = Math.pow(Math.max(0, 1 - distNorm * edgeNoise), 1.45);
          const nextVal = carveA[idx] + falloff * strength * 0.52;
          carveA[idx] = nextVal > 1 ? 1 : nextVal;
        }
      }

      hasActiveCarve = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const getLocalCoords = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e);
      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 1.5) return;

      // Interpolate between frames so fast sweeps carve a continuous, unbroken sand trail
      const spacing = Math.max(6, effectiveRadiusCss * 0.34);
      const steps = Math.min(10, Math.max(1, Math.ceil(dist / spacing)));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        carveAt(lastX + dx * t, lastY + dy * t, 0.88);
      }

      lastX = x;
      lastY = y;
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = getLocalCoords(e);
      lastX = x;
      lastY = y;
      carveAt(x, y, 1.0);
    };

    const onPointerLeave = () => {
      lastX = null;
      lastY = null;
    };

    const tick = () => {
      rafId = 0;
      if (!simCtx || !simImageData) return;

      const data = simImageData.data;
      let maxCarve = 0;

      // 1) Self-healing neighbor diffusion + relaxation + embossed sand rim shading
      for (let y = 1; y < simH - 1; y++) {
        const row = y * simW;
        for (let x = 1; x < simW - 1; x++) {
          const i = row + x;

          const c = carveA[i];
          const l = carveA[i - 1];
          const r = carveA[i + 1];
          const u = carveA[i - simW];
          const d = carveA[i + simW];

          // Neighbor smoothing closes the groove organically inward from its rims
          const neighborAvg = (l + r + u + d) * 0.25;
          let next = (c * 0.64 + neighborAvg * 0.36) * decayMultiplier;

          if (next < 0.0025) {
            next = 0;
          } else if (next > maxCarve) {
            maxCarve = next;
          }

          carveB[i] = next;

          const pIdx = i * 4;
          if (next <= 0.004) {
            data[pIdx + 3] = 0;
            continue;
          }

          // Local heightfield slope for tactile carved-sand lighting
          const gx = r - l;
          const gy = d - u;
          const grain = grainNoise[i];

          // Raised sunlit sand lip (sage-tinted #A7D796 / #F2F5F0) vs inner carved evergreen furrow (#1B2E24 / #0C1510)
          const rimLight = Math.max(0, (gx * 0.72 + gy * 0.72) * 2.8);
          const rimShadow = Math.max(0, (-gx * 0.72 - gy * 0.72) * 2.4);

          // Granular sparkle modulated along carved edges
          const sparkle = (grain - 0.5) * 0.35 * next;

          if (rimLight > 0.04) {
            // Subtle sunlit sage/sand rim highlight (#A7D796 -> #F2F5F0)
            const k = Math.min(1, rimLight + sparkle);
            data[pIdx] = 167 + k * 45;
            data[pIdx + 1] = 215 + k * 22;
            data[pIdx + 2] = 150 + k * 55;
            data[pIdx + 3] = Math.min(110, Math.round((rimLight * 0.42 + next * 0.16) * 255));
          } else {
            // Inner exposed sand furrow (#1B2E24 tinted with gentle shadow depth & granular texture)
            const depthShade = Math.max(0, Math.min(1, 0.55 + sparkle - rimShadow * 0.45));
            data[pIdx] = Math.round(16 + depthShade * 24);
            data[pIdx + 1] = Math.round(30 + depthShade * 38);
            data[pIdx + 2] = Math.round(23 + depthShade * 28);
            data[pIdx + 3] = Math.min(175, Math.round(next * (0.48 + grain * 0.24) * 255));
          }
        }
      }

      // Swap ping-pong buffers
      const tmp = carveA;
      carveA = carveB;
      carveB = tmp;

      // 2) Render smooth resting micro-sand base + upscaled carved sand field
      drawRestingSurface();

      simCtx.putImageData(simImageData, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(simCanvas, 0, 0, width, height);
      ctx.restore();

      // 3) Auto-sleep at 0% CPU once field relaxes below threshold
      if (maxCarve >= 0.005) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        carveA.fill(0);
        carveB.fill(0);
        hasActiveCarve = false;
        drawRestingSurface();
      }
    };

    parent.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerdown", onPointerDown, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerdown", onPointerDown);
      parent.removeEventListener("pointerleave", onPointerLeave);
      if (hasActiveCarve) {
        carveA.fill(0);
        carveB.fill(0);
      }
    };
  }, [healSpeed, carveRadius, grainOpacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-[5] h-full w-full",
        className
      )}
    />
  );
}

export default SelfHealingSandCanvas;
