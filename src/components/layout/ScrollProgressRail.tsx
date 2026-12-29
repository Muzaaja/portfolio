"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#A7D796] via-[#67B7C4] to-[#A7D796]"
    />
  );
}
