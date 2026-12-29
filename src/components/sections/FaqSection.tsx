"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/portfolio";
import { MOTION_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/cn";

const CATEGORIES = ["Semua", "Kolaborasi", "Tech Stack", "Ketersediaan"] as const;

export function FaqSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Semua");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visible =
    filter === "Semua"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="faq"
      className="bg-topo-pattern bg-[#14211A] px-5 py-16 sm:px-8 lg:px-16"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#67B7C4] uppercase">
              05 // FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#F2F5F0]">
              Quick Answers Before We Talk
            </h2>
          </div>

          {/* Frameless Underline-Glow Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-6">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "relative min-h-[40px] bg-transparent py-1.5 text-xs font-bold tracking-wide transition-colors focus-visible:outline-none cursor-pointer",
                    active ? "text-[#A7D796]" : "text-[#A5B8AE] hover:text-[#F2F5F0]"
                  )}
                >
                  {cat}
                  {active && (
                    <span className="underline-glow-bar absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#A7D796]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Frameless Hairline-Separated Accordion */}
        <div className="flex flex-col divide-y divide-[#2E463B]/65 border-y border-[#2E463B]/65">
          {visible.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="bg-transparent">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-none cursor-pointer"
                >
                  <span
                    className={cn(
                      "font-sans text-sm font-bold transition-colors sm:text-base",
                      isOpen
                        ? "text-[#A7D796]"
                        : "text-[#F2F5F0] group-hover:text-[#A7D796]"
                    )}
                  >
                    {item.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#A7D796]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={MOTION_TRANSITION}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 text-sm leading-relaxed text-[#A5B8AE]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
