"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isFinePointer, isReducedMotion } from "@/lib/motion";
import { useMotion } from "@/context/MotionContext";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, onComplete?: () => void) => void;
  stop: () => void;
  start: () => void;
  isLockedRef: React.MutableRefObject<boolean>;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    return {
      scrollTo: (target: string | number | HTMLElement, onComplete?: () => void) => {
        if (typeof target === "string") {
          document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
        } else if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: "smooth" });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
        onComplete?.();
      },
      stop: () => {},
      start: () => {},
      isLockedRef: { current: false },
    };
  }
  return ctx;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const isLockedRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  const { isMotionEnabled } = useMotion();

  useEffect(() => {
    if (!isMotionEnabled || isReducedMotion() || !isFinePointer()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isMotionEnabled]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, onComplete?: () => void) => {
      isLockedRef.current = true;
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);

      const unlock = () => {
        lockTimerRef.current = window.setTimeout(() => {
          isLockedRef.current = false;
          onComplete?.();
        }, 120);
      };

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: 0,
          duration: 1.0,
          onComplete: unlock,
        });
      } else {
        if (typeof target === "string") {
          document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
        } else if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: "smooth" });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
        lockTimerRef.current = window.setTimeout(() => {
          isLockedRef.current = false;
          onComplete?.();
        }, 600);
      }
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stop, start, isLockedRef }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
