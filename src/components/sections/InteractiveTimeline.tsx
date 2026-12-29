"use client";

import { useState } from "react";
import { EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from "@/data/portfolio";
import type { TimelineEntry } from "@/types/portfolio";
import { cn } from "@/lib/cn";

function TimelineColumn({
  title,
  kicker,
  items,
}: {
  title: string;
  kicker: string;
  items: TimelineEntry[];
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#67B7C4] uppercase">
          {kicker}
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-[#F2F5F0]">
          {title}
        </h3>
      </div>

      {/* Frameless editorial timeline with hairline dividers & glowing active bar */}
      <div className="timeline-scroll-mask flex flex-col divide-y divide-[#2E463B]/55 border-t border-[#2E463B]/60 py-1">
        {items.map((item, idx) => {
          const isActive = item.id === activeId;
          const isDimmed = hoveredId !== null && hoveredId !== item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              className={cn(
                "group relative flex w-full items-start gap-4 bg-transparent py-5 pr-2 pl-4 text-left transition-all duration-300 focus-visible:outline-none cursor-pointer",
                isDimmed ? "opacity-45" : "opacity-100"
              )}
            >
              {/* Active left glow accent line */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-4 bottom-4 left-0 w-[2px] rounded-full transition-all duration-300",
                  isActive
                    ? "bg-[#A7D796] underline-glow-bar opacity-100"
                    : "bg-[#2E463B] opacity-40 group-hover:bg-[#67B7C4] group-hover:opacity-80"
                )}
              />

              <span
                className={cn(
                  "mt-0.5 shrink-0 font-mono text-xs font-bold transition-colors",
                  isActive ? "text-[#A7D796]" : "text-[#6E867B]"
                )}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4
                    className={cn(
                      "font-sans text-base font-bold leading-snug transition-colors",
                      isActive ? "text-[#F2F5F0]" : "text-[#D6E2DC] group-hover:text-[#F2F5F0]"
                    )}
                  >
                    {item.organization}
                  </h4>
                  <span className="font-mono text-[10px] font-medium tracking-wider text-[#A7D796] uppercase">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#67B7C4]">
                  {item.role}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#A5B8AE]">
                  {item.period}
                </p>
                {isActive && (
                  <p className="mt-3 text-sm leading-relaxed text-[#A5B8AE]">
                    {item.summary}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function InteractiveTimeline() {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
      <TimelineColumn
        title="Education"
        kicker="ACADEMIC FOUNDATION"
        items={EDUCATION_TIMELINE}
      />
      <TimelineColumn
        title="Leadership & Experience"
        kicker="COORDINATION & IMPACT"
        items={EXPERIENCE_TIMELINE}
      />
    </div>
  );
}
