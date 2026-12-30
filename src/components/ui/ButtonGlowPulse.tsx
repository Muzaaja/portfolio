"use client";

import { useEffect } from "react";
import { useMotion } from "@/context/MotionContext";

/**
 * Global Radiant Click Light-Burst for All Buttons & Interactive Links
 *
 * Emits a soft, GPU-composited vertical aurora light beam at the exact pointer
 * coordinate whenever the user clicks any enabled <button>, <a>, <input>, or <textarea>.
 * Automatically disabled when MotionToggle is OFF or under prefers-reduced-motion.
 */
export function ButtonGlowPulse() {
  const { isMotionEnabled } = useMotion();

  useEffect(() => {
    if (!isMotionEnabled) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerDown = (e: PointerEvent) => {
      if (mq.matches) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'button:not(:disabled), a[href], input:not([type="hidden"]):not(:disabled), textarea:not(:disabled)'
      );
      if (!interactive) return;

      const pulse = document.createElement("span");
      pulse.className = "click-light-burst";
      pulse.setAttribute("aria-hidden", "true");
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;

      document.body.appendChild(pulse);
      window.setTimeout(() => {
        pulse.remove();
      }, 660);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMotionEnabled]);

  return null;
}

export default ButtonGlowPulse;
