"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/portfolio";

const SESSION_KEY = "zaidan_preloader_seen_v1";

export function MicroPreloader() {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem(SESSION_KEY) === "1") {
      return;
    }

    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(true);

    const start = performance.now();
    const duration = 680; // < 1 second micro-preloader
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setPercent(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D1611] text-[#F2F5F0]"
        >
          <p className="font-mono text-[11px] font-bold tracking-[0.24em] text-[#A7D796] uppercase">
            {PROFILE.brandMark}
          </p>
          <div className="mt-3 font-display text-6xl font-extrabold tabular-nums tracking-[-0.04em] sm:text-7xl">
            {String(percent).padStart(3, "0")}%
          </div>
          <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-[#22362C]">
            <div
              className="h-full origin-left bg-[#A7D796] transition-transform duration-75"
              style={{ transform: `scaleX(${percent / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
