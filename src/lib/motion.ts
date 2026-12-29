import type { Transition } from "motion/react";

export const MOTION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MOTION_TRANSITION: Transition = {
  duration: 0.42,
  ease: MOTION_EASE,
};

export const SPRING_NAV: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 26,
};

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 24,
};

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}
