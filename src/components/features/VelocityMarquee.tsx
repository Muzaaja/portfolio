"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "motion/react";

const ITEMS = [
  "FULL-STACK WEB",
  "TECHNICAL COORDINATOR",
  "UI/UX DESIGN SYSTEMS",
  "AGENTIC AI WORKFLOWS",
  "PHP · LARAVEL",
  "NEXT.JS · TYPESCRIPT",
  "PYTHON · LLM INTEGRATION",
];

function wrapNumber(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * Adapted from @magicui/scroll-based-velocity — reacts dynamically to scroll speed in Matte Evergreen style.
 */
export function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionRef.current * 2.2 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;

    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4);
    baseX.set(baseX.get() - moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrapNumber(-50, 0, v)}%`);

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[#2E463B] bg-[#14211A] py-4 select-none"
    >
      <motion.div style={{ x }} className="flex w-max items-center gap-8 will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8">
            {ITEMS.map((text) => (
              <span
                key={`${dup}-${text}`}
                className="inline-flex items-center gap-8 font-display text-lg font-extrabold tracking-wide text-[#A5B8AE] sm:text-xl"
              >
                <span>{text}</span>
                <span className="h-2 w-2 rounded-full bg-[#A7D796]" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
