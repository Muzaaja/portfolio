"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Inspired by @motion-primitives/scroll-progress, restyled to Option B Sage-Moss (#A7D796).
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#67B7C4] via-[#A7D796] to-[#8EC67B]"
    />
  );
}
