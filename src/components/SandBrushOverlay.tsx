"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type SandBrushTint = "sage" | "sand" | "mist";

export interface SandBrushOverlayProps {
  /** Color tint harmonic with Nocturnal Nature (#111C16). Default: "sage" */
  tint?: SandBrushTint;
  /** Particle & grain brush density multiplier. Default: 1 */
  density?: number;
  /** Trail decay duration in milliseconds (typically 900–1600ms). Default: 1200 */
  decayMs?: number;
  /** Disable effect completely on coarse touch devices when true; otherwise caps touch density. Default: false */
  disableOnTouch?: boolean;
  className?: string;
}

interface SandParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
  spriteIdx: number;
}

const TINT_PALETTES: Record<SandBrushTint, [string, string, string]> = {
  sage: ["167, 215, 150", "242, 245, 240", "124, 174, 134"],
  sand: ["200, 169, 126", "242, 245, 240", "168, 146, 112"],
  mist: ["103, 183, 196", "242, 245, 240", "146, 194, 178"],
};

/**
 * Generates pre-rendered offscreen sand-grain cluster sprites so each brush stamp
 * renders rich granular sand dispersion with frayed edges at <0.02ms per drawImage.
 */
function createGrainSprites(tint: SandBrushTint): HTMLCanvasElement[] {
  const palette = TINT_PALETTES[tint];
  const sprites: HTMLCanvasElement[] = [];

  // 4 organic stippled grain cluster stamps (frayed edges, never solid circles) + 2 fine dispersion flecks
  for (let s = 0; s < 6; s++) {
    const isFleck = s >= 4;
    const dim = isFleck ? 16 : 56;
    const off = document.createElement("canvas");
    off.width = dim;
    off.height = dim;
    const octx = off.getContext("2d");
    if (!octx) continue;

    const cx = dim / 2;
    const cy = dim / 2;
    const maxR = dim * 0.46;

    // Deterministic seed per sprite for crisp, consistent grain texture
    let seed = (s + 1) * 7919 + tint.charCodeAt(0) * 131;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const dotCount = isFleck ? 7 : 95;
    for (let i = 0; i < dotCount; i++) {
      // Polar distribution weighted toward center with organically frayed outer grains
      const angle = rand() * Math.PI * 2;
      const dist = Math.pow(rand(), 0.72) * maxR;
      const px = cx + Math.cos(angle) * dist;
      const py = cy + Math.sin(angle) * dist;

      const edgeFalloff = 1 - dist / maxR;
      const grainAlpha = (0.14 + rand() * 0.56) * (0.28 + edgeFalloff * 0.72);
      const grainW = isFleck ? 0.9 + rand() * 1.4 : 0.7 + rand() * 1.5;
      const grainH = grainW * (0.65 + rand() * 0.75);
      const color = palette[Math.floor(rand() * palette.length)];

      octx.fillStyle = `rgba(${color}, ${grainAlpha.toFixed(3)})`;
      octx.fillRect(px - grainW * 0.5, py - grainH * 0.5, grainW, grainH);
    }

    sprites.push(off);
  }

  return sprites;
}

/**
 * Interactive Sand-Brush Reveal Overlay
 *
 * - 100% transparent/clean by default (zero static grain, zero idle CPU).
 * - Reveals granular sand-brush trails & dispersing particles strictly where the cursor or touch sweeps.
 * - Listens non-blockingly on its parent section container so buttons, forms, links, and draggable stickers stay 100% interactive.
 */
export function SandBrushOverlay({
  tint = "sage",
  density = 1,
  decayMs = 1200,
  disableOnTouch = false,
  className,
}: SandBrushOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (disableOnTouch && isCoarsePointer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const effectiveDensity = Math.max(
      0.2,
      density * (isCoarsePointer ? 0.5 : 1)
    );
    const clampedDecay = Math.max(500, Math.min(2600, decayMs));
    const sprites = createGrainSprites(tint);
    if (sprites.length === 0) return;

    let width = parent.clientWidth;
    let height = parent.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncSize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
    });
    resizeObserver.observe(parent);

    const particles: SandParticle[] = [];
    const MAX_PARTICLES = Math.round(240 * effectiveDensity);

    let lastX: number | null = null;
    let lastY: number | null = null;
    let rafId = 0;
    let lastFrameTime = 0;

    const spawnAt = (x: number, y: number, vx: number, vy: number, isClickBurst = false) => {
      const speed = Math.hypot(vx, vy);
      const nx = speed > 0.01 ? vx / speed : 0;
      const ny = speed > 0.01 ? vy / speed : 0;

      // 1) Primary granular sand-brush cluster stamp
      const clusterCount = isClickBurst
        ? Math.max(2, Math.round(3 * effectiveDensity))
        : Math.max(1, Math.round(1.2 * effectiveDensity));

      for (let i = 0; i < clusterCount; i++) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        const spread = isClickBurst ? 18 : 10;
        const life = clampedDecay * (0.78 + Math.random() * 0.34);

        particles.push({
          x: x + (Math.random() - 0.5) * spread,
          y: y + (Math.random() - 0.5) * spread,
          vx: vx * 0.06 + (Math.random() - 0.5) * 0.45,
          vy: vy * 0.06 + (Math.random() - 0.5) * 0.45 + 0.06,
          size: 28 + Math.random() * 24 + Math.min(18, speed * 0.45),
          alpha: 0.24 + Math.random() * 0.18,
          life,
          maxLife: life,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.012,
          spriteIdx: Math.floor(Math.random() * 4), // cluster sprites 0..3
        });
      }

      // 2) Fine granular dispersion flecks kicking off in the sweep direction
      const fleckCount = Math.min(
        4,
        Math.max(1, Math.round((isClickBurst ? 3 : speed / 12) * effectiveDensity))
      );

      for (let i = 0; i < fleckCount; i++) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        const kick = 0.6 + Math.random() * Math.min(2.8, speed * 0.14 + 0.8);
        const angle = (Math.random() - 0.5) * 1.1;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const dirX = nx * cos - ny * sin || Math.cos(Math.random() * Math.PI * 2);
        const dirY = nx * sin + ny * cos || Math.sin(Math.random() * Math.PI * 2);
        const life = clampedDecay * (0.6 + Math.random() * 0.45);

        particles.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          vx: dirX * kick,
          vy: dirY * kick + 0.08,
          size: 10 + Math.random() * 10,
          alpha: 0.34 + Math.random() * 0.24,
          life,
          maxLife: life,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.04,
          spriteIdx: 4 + Math.floor(Math.random() * 2), // fleck sprites 4..5
        });
      }

      if (!rafId) {
        lastFrameTime = performance.now();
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
      if (disableOnTouch && e.pointerType === "touch") return;
      const { x, y } = getLocalCoords(e);

      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist < 2) return;

      // Interpolate points across fast sweeps so the sand brush remains continuous
      const stepSpacing = isCoarsePointer ? 22 : 14;
      const steps = Math.min(8, Math.max(1, Math.ceil(dist / stepSpacing)));

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        spawnAt(lastX + dx * t, lastY + dy * t, dx / steps, dy / steps, false);
      }

      lastX = x;
      lastY = y;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (disableOnTouch && e.pointerType === "touch") return;
      const { x, y } = getLocalCoords(e);
      lastX = x;
      lastY = y;
      spawnAt(x, y, 0, 0, true);
    };

    const onPointerLeave = () => {
      lastX = null;
      lastY = null;
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = Math.min(48, Math.max(8, now - lastFrameTime));
      lastFrameTime = now;
      const dtScale = dt / 16.67;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife; // 1 -> 0
        // Ease-out quadratic settle so trail dissolves naturally
        const fade = progress * progress;

        p.vx *= Math.pow(0.93, dtScale);
        p.vy *= Math.pow(0.93, dtScale);
        p.x += p.vx * dtScale;
        p.y += p.vy * dtScale;
        p.rotation += p.vRot * dtScale;

        const sprite = sprites[p.spriteIdx];
        if (!sprite) continue;

        const drawSize = p.size * (0.82 + (1 - progress) * 0.28);
        ctx.save();
        ctx.globalAlpha = p.alpha * fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      // Idle sleep: stop animation loop completely when all particles have settled
      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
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
    };
  }, [tint, density, decayMs, disableOnTouch, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-[15] h-full w-full",
        className
      )}
    />
  );
}

export default SandBrushOverlay;
