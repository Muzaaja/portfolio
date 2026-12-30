"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";

const STORAGE_KEY = "portfolio-motion-enabled";

export const MASCOT_SPRITE_PATHS = {
  idle: "/assets/mascot/sprites/01_idle.png",
  wink_peace: "/assets/mascot/sprites/02_wink_peace.png",
  excited: "/assets/mascot/sprites/03_excited.png",
  wave_hello: "/assets/mascot/sprites/04_wave_hello.png",
  crouch_ready: "/assets/mascot/sprites/05_crouch_ready.png",
  jump_midair: "/assets/mascot/sprites/06_jump_midair.png",
  land_soft: "/assets/mascot/sprites/07_land_soft.png",
  run_stride: "/assets/mascot/sprites/08_run_stride.png",
  point_menu: "/assets/mascot/sprites/09_point_menu.png",
  thinking: "/assets/mascot/sprites/10_thinking.png",
  shy_blush: "/assets/mascot/sprites/11_shy_blush.png",
  sleepy_doze: "/assets/mascot/sprites/12_sleepy_doze.png",
} as const;

export const MASCOT_TOGGLE_PATHS = {
  awake: "/assets/mascot/toggle/toggle_awake.png",
  sleep: "/assets/mascot/toggle/toggle_sleep.png",
  drag: "/assets/mascot/toggle/toggle_drag.png",
} as const;

export type MascotSpriteKey = keyof typeof MASCOT_SPRITE_PATHS;

interface MotionContextValue {
  isMotionEnabled: boolean;
  mounted: boolean;
  setMotionEnabled: (enabled: boolean) => void;
  toggleMotion: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  isMotionEnabled: true,
  mounted: false,
  setMotionEnabled: () => {},
  toggleMotion: () => {},
});

export function useMotion() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  // Default to true on SSR to prevent hydration mismatch; resolve real preference on client mount
  const [isMotionEnabled, setIsMotionEnabled] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    // 1. Preload all 14 mascot PNGs once on client mount for zero-flicker frame swaps
    const allAssets = [
      ...Object.values(MASCOT_SPRITE_PATHS),
      ...Object.values(MASCOT_TOGGLE_PATHS),
    ];
    allAssets.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });

    // 2. Resolve initial motion preference from localStorage or system prefers-reduced-motion
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "true" || saved === "false") {
        setIsMotionEnabled(saved === "true");
      } else {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        setIsMotionEnabled(!prefersReduced);
      }
    } catch {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setIsMotionEnabled(!prefersReduced);
    }

    setMounted(true);
  }, []);

  // Sync data-motion="reduced" on <html> whenever motion state changes
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (isMotionEnabled) {
      root.removeAttribute("data-motion");
    } else {
      root.setAttribute("data-motion", "reduced");
    }
  }, [isMotionEnabled, mounted]);

  const setMotionEnabled = useCallback((enabled: boolean) => {
    setIsMotionEnabled(enabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      // Ignore storage quota / private mode restrictions
    }
  }, []);

  const toggleMotion = useCallback(() => {
    setIsMotionEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <MotionContext.Provider
      value={{
        isMotionEnabled,
        mounted,
        setMotionEnabled,
        toggleMotion,
      }}
    >
      <MotionConfig reducedMotion="user">
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}
