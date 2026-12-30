"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useMotion } from "@/context/MotionContext";

export interface FolderOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface FolderTransitionPayload {
  targetRoute: string;
  originRect: FolderOriginRect;
  previewImages: string[];
}

interface FolderTransitionContextValue {
  triggerFolderTransition: (payload: FolderTransitionPayload) => void;
  isTransitioning: boolean;
}

const FolderTransitionContext = createContext<FolderTransitionContextValue>({
  triggerFolderTransition: () => {},
  isTransitioning: false,
});

export function useFolderTransition() {
  return useContext(FolderTransitionContext);
}

interface BurstCardSlot {
  id: number;
  image: string;
  targetX: number; // viewport % offset from center (-50..+50)
  targetY: number; // viewport % offset from center (-50..+50)
  rotate: number;
  scale: number;
  delay: number;
}

// 12-card full-screen desktop coverage grid (4 columns x 3 rows) with organic angles
const DESKTOP_SLOTS: Omit<BurstCardSlot, "id" | "image" | "delay">[] = [
  { targetX: -38, targetY: -36, rotate: -7, scale: 1.24 },
  { targetX: -12, targetY: -38, rotate: 4, scale: 1.2 },
  { targetX: 14, targetY: -35, rotate: -5, scale: 1.26 },
  { targetX: 39, targetY: -37, rotate: 8, scale: 1.22 },
  { targetX: -40, targetY: 0, rotate: 6, scale: 1.3 },
  { targetX: -14, targetY: -2, rotate: -4, scale: 1.34 },
  { targetX: 15, targetY: 3, rotate: 5, scale: 1.32 },
  { targetX: 40, targetY: -1, rotate: -8, scale: 1.28 },
  { targetX: -37, targetY: 36, rotate: -6, scale: 1.25 },
  { targetX: -11, targetY: 38, rotate: 7, scale: 1.22 },
  { targetX: 14, targetY: 36, rotate: -5, scale: 1.26 },
  { targetX: 38, targetY: 37, rotate: 6, scale: 1.24 },
];

// 8-card lightweight mobile coverage grid (2 columns x 4 rows) for silky 60fps
const MOBILE_SLOTS: Omit<BurstCardSlot, "id" | "image" | "delay">[] = [
  { targetX: -26, targetY: -38, rotate: -6, scale: 1.26 },
  { targetX: 26, targetY: -36, rotate: 7, scale: 1.24 },
  { targetX: -28, targetY: -12, rotate: 5, scale: 1.3 },
  { targetX: 28, targetY: -10, rotate: -5, scale: 1.28 },
  { targetX: -26, targetY: 14, rotate: -7, scale: 1.3 },
  { targetX: 26, targetY: 16, rotate: 6, scale: 1.28 },
  { targetX: -25, targetY: 39, rotate: 4, scale: 1.24 },
  { targetX: 25, targetY: 38, rotate: -6, scale: 1.26 },
];

type TransitionPhase = "idle" | "bursting" | "revealing" | "reduced";

interface ActiveTransitionState {
  phase: TransitionPhase;
  targetRoute: string;
  originX: number;
  originY: number;
  slots: BurstCardSlot[];
}

export function FolderTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isMotionEnabled } = useMotion();
  const [state, setState] = useState<ActiveTransitionState | null>(null);

  const navTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const cleanupTimerRef = useRef<number | null>(null);

  const clearAllTimers = useCallback(() => {
    if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
    if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
    if (cleanupTimerRef.current) window.clearTimeout(cleanupTimerRef.current);
    navTimerRef.current = null;
    revealTimerRef.current = null;
    cleanupTimerRef.current = null;
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  // Phase 3: Reveal target gallery once pathname switches to targetRoute
  useEffect(() => {
    if (!state) return;
    if (state.phase === "bursting" && pathname === state.targetRoute) {
      if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = window.setTimeout(() => {
        setState((prev) => (prev ? { ...prev, phase: "revealing" } : null));
        cleanupTimerRef.current = window.setTimeout(() => {
          setState(null);
        }, 420);
      }, 80);
    } else if (state.phase === "reduced" && pathname === state.targetRoute) {
      cleanupTimerRef.current = window.setTimeout(() => {
        setState(null);
      }, 220);
    }
  }, [pathname, state]);

  const triggerFolderTransition = useCallback(
    ({ targetRoute, originRect, previewImages }: FolderTransitionPayload) => {
      if (state) return;
      clearAllTimers();

      const reduceMotion =
        !isMotionEnabled ||
        (typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches);

      const originX = originRect.left + originRect.width / 2;
      const originY = originRect.top + originRect.height / 2;

      if (reduceMotion) {
        setState({
          phase: "reduced",
          targetRoute,
          originX,
          originY,
          slots: [],
        });
        navTimerRef.current = window.setTimeout(() => {
          router.push(targetRoute);
        }, 140);
        // Safety fallback cleanup
        cleanupTimerRef.current = window.setTimeout(() => setState(null), 900);
        return;
      }

      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const template = isMobile ? MOBILE_SLOTS : DESKTOP_SLOTS;
      const images = previewImages.length > 0 ? previewImages : ["/images/projects/ruca.svg"];

      const slots: BurstCardSlot[] = template.map((slot, idx) => ({
        id: idx,
        image: images[idx % images.length],
        ...slot,
        delay: idx * 0.02,
      }));

      setState({
        phase: "bursting",
        targetRoute,
        originX,
        originY,
        slots,
      });

      // Phase 2: Route push at ~500ms once cards + matte veil fully cover the viewport
      navTimerRef.current = window.setTimeout(() => {
        router.push(targetRoute);
      }, 500);

      // Safety fallback in case user clicked while already on targetRoute or navigation is instant
      revealTimerRef.current = window.setTimeout(() => {
        setState((prev) => (prev && prev.phase === "bursting" ? { ...prev, phase: "revealing" } : prev));
        cleanupTimerRef.current = window.setTimeout(() => {
          setState(null);
        }, 420);
      }, 1150);
    },
    [clearAllTimers, isMotionEnabled, router, state]
  );

  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;

  return (
    <FolderTransitionContext.Provider
      value={{
        triggerFolderTransition,
        isTransitioning: Boolean(state),
      }}
    >
      {children}

      <AnimatePresence>
        {state && (
          <div
            aria-hidden="true"
            className="pointer-events-auto fixed inset-0 z-[100] overflow-hidden"
          >
            {/* Reduced-Motion Crisp 200ms Evergreen Fade */}
            {state.phase === "reduced" ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="absolute inset-0 bg-[#111C16]"
              />
            ) : (
              <>
                {/* Base Matte Evergreen Cover Layer (320ms -> 520ms) prevents any white flash on route swap */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={
                    state.phase === "revealing"
                      ? { opacity: 0 }
                      : { opacity: 1 }
                  }
                  transition={
                    state.phase === "revealing"
                      ? { duration: 0.36, ease: [0.16, 1, 0.3, 1] }
                      : { duration: 0.24, delay: 0.28, ease: "easeInOut" }
                  }
                  className="absolute inset-0 z-10 bg-[#111C16]"
                />

                {/* Full-Screen Staggered File Burst Cards */}
                <div className="relative z-20 h-full w-full">
                  {state.slots.map((slot) => {
                    const destX = vw * 0.5 + (slot.targetX / 100) * vw;
                    const destY = vh * 0.5 + (slot.targetY / 100) * vh;

                    return (
                      <motion.div
                        key={slot.id}
                        initial={{
                          left: state.originX,
                          top: state.originY,
                          x: "-50%",
                          y: "-50%",
                          scale: 0.25,
                          rotate: 0,
                          opacity: 0,
                        }}
                        animate={
                          state.phase === "revealing"
                            ? {
                                left: destX,
                                top: destY - 24,
                                x: "-50%",
                                y: "-50%",
                                scale: slot.scale * 1.08,
                                rotate: slot.rotate * 1.15,
                                opacity: 0,
                              }
                            : {
                                left: destX,
                                top: destY,
                                x: "-50%",
                                y: "-50%",
                                scale: slot.scale,
                                rotate: slot.rotate,
                                opacity: 1,
                              }
                        }
                        transition={
                          state.phase === "revealing"
                            ? {
                                duration: 0.36,
                                delay: slot.delay * 0.4,
                                ease: [0.16, 1, 0.3, 1],
                              }
                            : {
                                duration: 0.44,
                                delay: slot.delay,
                                ease: [0.16, 1, 0.3, 1],
                              }
                        }
                        className="absolute aspect-[16/10] w-[48vw] overflow-hidden rounded-2xl border border-[#F2F5F0]/15 bg-[#16231C] shadow-2xl will-change-transform md:w-[27vw]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={slot.image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}
      </AnimatePresence>
    </FolderTransitionContext.Provider>
  );
}
