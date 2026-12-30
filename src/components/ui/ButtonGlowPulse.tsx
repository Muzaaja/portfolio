"use client";

import { useEffect } from "react";

/**
 * Global Radiant Click Light-Burst for All Buttons & Interactive Links
 *
 * Emits a soft, GPU-composited radial sage-white light halo at the exact pointer
 * coordinate whenever the user clicks any enabled <button> or <a>, then cleans up
 * automatically after 540ms. Disabled cleanly under prefers-reduced-motion.
 */
export function ButtonGlowPulse() {
  useEffect(() => {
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
  }, []);

  return null;
}

export default ButtonGlowPulse;
