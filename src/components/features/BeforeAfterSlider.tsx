"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  title: string;
  imageSrc: string;
  problem: string;
  solution: string;
  techStack: string[];
}

export function BeforeAfterSlider({
  title,
  imageSrc,
  problem,
  solution,
  techStack,
}: BeforeAfterSliderProps) {
  const [percent, setPercent] = useState(50);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono font-bold text-[#A5B8AE] uppercase">
          Before · Wireframe Blueprint
        </span>
        <span className="font-mono font-bold text-[#A7D796] uppercase">
          After · Final Build
        </span>
      </div>

      <div
        data-cursor="Drag"
        className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#2E463B] bg-[#0D1611] select-none"
      >
        {/* AFTER LAYER: High-craft final visual */}
        <div className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={`${title} final build preview`}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111C16]/95 via-[#111C16]/50 to-transparent" />
          <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-[#A7D796]/35 bg-[#1B2C24]/88 p-4 backdrop-blur-md">
            <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#A7D796] uppercase">
              FINAL SHIPPED SOLUTION
            </span>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F2F5F0] sm:text-sm">
              {solution}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {techStack.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#22362C] px-2.5 py-0.5 font-mono text-[10px] text-[#A7D796]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BEFORE LAYER: Wireframe / Problem Blueprint (GPU clip-path) */}
        <div
          className="absolute inset-0 bg-[#101814] p-5"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, #2E463B 1px, transparent 1px), linear-gradient(to bottom, #2E463B 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-dashed border-[#67B7C4]/60 bg-[#111C16]/85 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#67B7C4] uppercase">
                WIREFRAME · INITIAL PROBLEM
              </span>
              <span className="rounded border border-dashed border-[#2E463B] px-2 py-0.5 font-mono text-[10px] text-[#A5B8AE]">
                LOW-FI SPEC
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 opacity-60">
              <div className="h-10 rounded border border-dashed border-[#2E463B] bg-[#1B2C24]/50" />
              <div className="col-span-2 h-10 rounded border border-dashed border-[#2E463B] bg-[#1B2C24]/50" />
            </div>
            <p className="line-clamp-3 font-mono text-xs leading-relaxed text-[#A5B8AE]">
              {problem}
            </p>
          </div>
        </div>

        {/* Divider Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 bg-[#A7D796] shadow-[0_0_16px_rgba(167,215,150,0.8)]"
          style={{ left: `${percent}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#A7D796] bg-[#111C16] text-[#A7D796] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Accessible Range Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={percent}
          aria-label={`Bandingkan wireframe dan hasil akhir untuk ${title}`}
          onChange={(e) => setPercent(Number(e.target.value))}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
