"use client";

import { useState } from "react";
import { NatureBackdrop } from "@/components/ui/NatureBackdrop";
import { NATURE_MEDIA } from "@/data/nature-media";
import { cn } from "@/lib/cn";

const LETTERS = "PORTOFOLIO".split("");

export function LetterPortal() {
  const [selectedIndex, setSelectedIndex] = useState(2); // Default 'R'

  return (
    <section
      id="portal"
      aria-label="PORTOFOLIO Interactive Letter Portal"
      className="relative flex min-h-[420px] w-full flex-col items-center justify-center overflow-hidden px-5 py-24 sm:min-h-[480px]"
    >
      {/* Aurora Borealis & Pine Coastline Photography */}
      <NatureBackdrop
        src={NATURE_MEDIA.portalAurora.src}
        alt={NATURE_MEDIA.portalAurora.alt}
        scrimClassName="bg-gradient-to-b from-[#111C16] via-[#111C16]/52 to-[#14211A]"
      />

      {/* Subtle Topographic Concentric Rings */}
      <svg
        viewBox="0 0 1200 400"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      >
        <ellipse cx="600" cy="200" rx="540" ry="165" stroke="#A7D796" strokeOpacity="0.16" />
        <ellipse cx="600" cy="200" rx="380" ry="118" stroke="#67B7C4" strokeOpacity="0.22" />
        <ellipse cx="600" cy="200" rx="220" ry="72" stroke="#F2F5F0" strokeOpacity="0.12" />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#A7D796] uppercase sm:text-[11px]">
          Choose a letter to enter through · Aurora Portal
        </span>

        {/* Frameless Accessible Radiogroup of PORTOFOLIO Letters with Underline Glow */}
        <div
          role="radiogroup"
          aria-label="Choose the letter to enter through"
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
        >
          {LETTERS.map((letter, idx) => {
            const checked = idx === selectedIndex;
            return (
              <button
                key={`${letter}-${idx}`}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "relative flex h-16 w-10 items-center justify-center bg-transparent font-display text-4xl font-extrabold transition-all duration-300 focus-visible:outline-none cursor-pointer sm:h-24 sm:w-16 sm:text-6xl lg:h-28 lg:w-20 lg:text-7xl",
                  checked
                    ? "scale-115 text-[#A7D796] drop-shadow-[0_0_24px_rgba(167,215,150,0.6)]"
                    : "text-[#F2F5F0]/55 hover:text-[#F2F5F0]"
                )}
              >
                {letter}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute right-1 bottom-0 left-1 h-[3px] rounded-full transition-all duration-300",
                    checked
                      ? "scale-x-100 bg-[#A7D796] underline-glow-bar opacity-100"
                      : "scale-x-0 bg-[#67B7C4] opacity-0"
                  )}
                />
              </button>
            );
          })}
        </div>

        <p className="mt-7 font-mono text-xs text-[#A5B8AE]">
          Active Aperture: Letter{" "}
          <span className="font-bold text-[#A7D796]">
            &ldquo;{LETTERS[selectedIndex]}&rdquo;
          </span>{" "}
          — Continue scrolling into the Matte Pine Showcase
        </p>
      </div>
    </section>
  );
}
