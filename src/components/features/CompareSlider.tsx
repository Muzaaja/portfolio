"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface CompareSliderProps {
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  year: string;
  impact: string;
  natureImage: string;
  gradient: [string, string];
}

/**
 * Adapted from @aceternity/compare — interactive Before (Wireframe) / After (Final Production) slider
 * with #A7D796 divider, pointer drag & keyboard Left/Right arrow support.
 */
export function CompareSlider({
  title,
  subtitle,
  slug,
  category,
  year,
  impact,
  natureImage,
  gradient,
}: CompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(8, Math.min(92, next)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      className="relative h-[340px] w-full overflow-hidden rounded-[28px] border border-[#2E463B] bg-[#14211A] select-none touch-none sm:h-[460px] cursor-ew-resize"
    >
      {/* AFTER LAYER (Final Polished Build — Full Background) */}
      <div className="absolute inset-0">
        <Image
          src={natureImage}
          alt={`${title} final build`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${gradient[0]}DF 0%, ${gradient[1]}88 100%)`,
          }}
        />
        <div className="absolute inset-5 flex flex-col justify-between rounded-2xl border border-white/15 bg-[#111C16]/76 p-6 backdrop-blur-md sm:inset-10 sm:p-9">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-300/80" />
              <span className="h-3 w-3 rounded-full bg-[#A7D796]" />
              <span className="ml-2 font-mono text-xs text-[#A5B8AE]">
                {slug}.zaidan.dev
              </span>
            </div>
            <span className="rounded-full border border-[#A7D796]/40 bg-[#1B2C24]/90 px-3 py-1 font-mono text-[10px] font-bold text-[#A7D796]">
              AFTER · FINAL UI
            </span>
          </div>
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-[#A7D796] uppercase">
              {category} · {year}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F2F5F0] sm:text-4xl">
              {subtitle}
            </h2>
            <p className="mt-2 font-mono text-xs text-[#67B7C4]">{impact}</p>
          </div>
        </div>
      </div>

      {/* BEFORE LAYER (Figma Wireframe / IA Blueprint clipped by percent) */}
      <div
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        className="absolute inset-0 bg-[#111C16]"
      >
        <div className="bg-topo-pattern absolute inset-0 opacity-90" />
        <div className="absolute inset-5 flex flex-col justify-between rounded-2xl border border-dashed border-[#67B7C4]/50 bg-[#14211A]/90 p-6 sm:inset-10 sm:p-9">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-[#67B7C4]/50 bg-[#182E30] px-3 py-1 font-mono text-[10px] font-bold text-[#67B7C4]">
              BEFORE · WIREFRAME &amp; IA
            </span>
            <span className="font-mono text-[11px] text-[#A5B8AE]">
              Figma Blueprint Spec
            </span>
          </div>

          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8 flex flex-col gap-3">
              <div className="h-6 w-2/3 rounded-lg border border-dashed border-[#2E463B] bg-[#1B2C24]" />
              <div className="h-4 w-full rounded-lg border border-dashed border-[#2E463B] bg-[#1B2C24]/70" />
              <div className="h-24 w-full rounded-xl border border-dashed border-[#67B7C4]/40 bg-[#1B2C24]/50 p-3 font-mono text-[11px] text-[#A5B8AE]">
                User Flow → Information Architecture → Low-Fi Wireframe → Interactive Prototype
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-3">
              <div className="h-20 rounded-xl border border-dashed border-[#A7D796]/40 bg-[#1B2C24]/60" />
              <div className="h-16 rounded-xl border border-dashed border-[#2E463B] bg-[#1B2C24]/60" />
            </div>
          </div>
        </div>
      </div>

      {/* Divider Handle (#A7D796 + Keyboard Accessible Slider) */}
      <div
        style={{ left: `${percent}%` }}
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] -translate-x-1/2 bg-[#A7D796] shadow-[0_0_20px_rgba(167,215,150,0.7)]"
      >
        <button
          type="button"
          role="slider"
          aria-label="Geser perbandingan Before Wireframe dan After Final UI"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(percent)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPercent((p) => Math.max(8, p - 5));
            if (e.key === "ArrowRight") setPercent((p) => Math.min(92, p + 5));
          }}
          className="pointer-events-auto absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0F1A14] bg-[#A7D796] text-[#0F1A14] shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F5F0] cursor-ew-resize"
        >
          <MoveHorizontal className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
