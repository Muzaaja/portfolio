"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  MASCOT_SPRITE_PATHS,
  useMotion,
  type MascotSpriteKey,
} from "@/context/MotionContext";
import { cn } from "@/lib/cn";

export interface NavbarMascotProps {
  /** Center X coordinate (px relative to nav container) of the currently active link */
  targetX: number | null;
  /** Index of the currently active nav item (0..N-1) */
  activeIndex: number;
  /** Index of a currently hovered nav item, or null if none */
  hoveredIndex: number | null;
  /** Incremented when navigation was triggered by an explicit link click (for celebration reaction) */
  clickNavNonce: number;
}

const IDLE_REACTIONS: MascotSpriteKey[] = [
  "wink_peace",
  "excited",
  "thinking",
  "wave_hello",
];

type AnimPhase =
  | "greeting"
  | "idle"
  | "idle_reaction"
  | "click_reaction"
  | "pointing"
  | "crouch"
  | "jump"
  | "run"
  | "land"
  | "sleepy";

/**
 * Interactive 12-Sprite Chibi Navbar Mascot
 *
 * - Anchored horizontally to the center of the active nav link (`targetX`), feet seated 2–4px above link text.
 * - Full state machine: greeting wave -> idle breathing & random expressions -> hover pointing ->
 *   parabolic 1-tab jump or multi-tab run stride -> 15s inactivity doze -> direct-click Easter egg.
 * - Cleanly cancels all pending timers on rapid tab switching or unmount.
 */
export function NavbarMascot({
  targetX,
  activeIndex,
  hoveredIndex,
  clickNavNonce,
}: NavbarMascotProps) {
  const { isMotionEnabled, mounted } = useMotion();

  const [sprite, setSprite] = useState<MascotSpriteKey>("wave_hello");
  const [phase, setPhase] = useState<AnimPhase>("greeting");
  const [facingLeft, setFacingLeft] = useState<boolean>(false);
  const [xPos, setXPos] = useState<number>(targetX ?? 0);
  const [moveDuration, setMoveDuration] = useState<number>(0);

  const prevIndexRef = useRef<number>(activeIndex);
  const prevClickNonceRef = useRef<number>(clickNavNonce);
  const hasInitializedRef = useRef<boolean>(false);
  const isTransitioningRef = useRef<boolean>(false);

  const transitionTimersRef = useRef<number[]>([]);
  const idleTimerRef = useRef<number | null>(null);
  const inactivityTimerRef = useRef<number | null>(null);

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach((id) => window.clearTimeout(id));
    transitionTimersRef.current = [];
  }, []);

  const scheduleTransition = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    transitionTimersRef.current.push(id);
    return id;
  }, []);

  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  // Sync X position immediately on first measurement or resize when stationary
  useEffect(() => {
    if (targetX === null) return;
    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      setMoveDuration(0);
      setXPos(targetX);
      return;
    }
    if (!isTransitioningRef.current) {
      setMoveDuration(0.18);
      setXPos(targetX);
    }
  }, [targetX]);

  // 1. Reduced Motion Override
  useEffect(() => {
    if (!mounted) return;
    if (!isMotionEnabled) {
      clearTransitionTimers();
      clearIdleTimer();
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      isTransitioningRef.current = false;
      setSprite("sleepy_doze");
      setPhase("sleepy");
      setFacingLeft(false);
      setMoveDuration(0);
      if (targetX !== null) setXPos(targetX);
      return;
    }

    // Wake up cleanly if motion was just re-enabled
    setSprite("wave_hello");
    setPhase("greeting");
    const id = scheduleTransition(() => {
      setSprite("idle");
      setPhase("idle");
    }, 1800);

    return () => {
      window.clearTimeout(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMotionEnabled, mounted]);

  // 2. Dynamic Idle Expression Cycle (every 4.5s–7s when stationary in "idle")
  useEffect(() => {
    clearIdleTimer();
    if (!isMotionEnabled || phase !== "idle") return;

    const delay = 4500 + Math.random() * 2500;
    idleTimerRef.current = window.setTimeout(() => {
      if (isTransitioningRef.current) return;
      const pick =
        IDLE_REACTIONS[Math.floor(Math.random() * IDLE_REACTIONS.length)];
      setSprite(pick);
      setPhase("idle_reaction");

      idleTimerRef.current = window.setTimeout(() => {
        if (!isTransitioningRef.current) {
          setSprite("idle");
          setPhase("idle");
        }
      }, 1400);
    }, delay);

    return clearIdleTimer;
  }, [phase, isMotionEnabled, clearIdleTimer]);

  // 3. 15-Second Inactivity Doze Watcher
  useEffect(() => {
    if (!isMotionEnabled) return;

    const resetInactivity = () => {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      setPhase((current) => {
        if (current === "sleepy") {
          setSprite("idle");
          return "idle";
        }
        return current;
      });
      inactivityTimerRef.current = window.setTimeout(() => {
        if (!isTransitioningRef.current) {
          setSprite("sleepy_doze");
          setPhase("sleepy");
          setFacingLeft(false);
        }
      }, 15000);
    };

    resetInactivity();
    window.addEventListener("scroll", resetInactivity, { passive: true });
    window.addEventListener("mousemove", resetInactivity, { passive: true });
    window.addEventListener("pointerdown", resetInactivity, { passive: true });
    window.addEventListener("keydown", resetInactivity, { passive: true });

    return () => {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      window.removeEventListener("scroll", resetInactivity);
      window.removeEventListener("mousemove", resetInactivity);
      window.removeEventListener("pointerdown", resetInactivity);
      window.removeEventListener("keydown", resetInactivity);
    };
  }, [isMotionEnabled]);

  // 4. Hover Anticipation (pointing toward a different hovered nav link)
  useEffect(() => {
    if (!isMotionEnabled || isTransitioningRef.current) return;

    if (hoveredIndex !== null && hoveredIndex !== activeIndex) {
      setFacingLeft(hoveredIndex < activeIndex);
      setSprite("point_menu");
      setPhase("pointing");
    } else if (phase === "pointing") {
      setFacingLeft(false);
      setSprite("idle");
      setPhase("idle");
    }
  }, [hoveredIndex, activeIndex, isMotionEnabled, phase]);

  // 5. Navigating / Scrolling Between Menu Items (Short 1-tab jump vs Long 2+ tab run)
  useEffect(() => {
    const prevIdx = prevIndexRef.current;
    const wasExplicitClick = clickNavNonce !== prevClickNonceRef.current;
    prevIndexRef.current = activeIndex;
    prevClickNonceRef.current = clickNavNonce;

    if (targetX === null || prevIdx === activeIndex) return;

    if (!isMotionEnabled) {
      setMoveDuration(0);
      setXPos(targetX);
      setSprite("sleepy_doze");
      setPhase("sleepy");
      return;
    }

    clearTransitionTimers();
    clearIdleTimer();
    isTransitioningRef.current = true;

    const distance = Math.abs(activeIndex - prevIdx);
    const goingLeft = activeIndex < prevIdx;
    setFacingLeft(goingLeft);

    if (distance === 1) {
      // Short Distance: Crouch (90ms) -> Parabolic Jump (380ms) -> Soft Land (160ms) -> Idle / Celebrate
      setSprite("crouch_ready");
      setPhase("crouch");
      setMoveDuration(0);

      scheduleTransition(() => {
        setSprite("jump_midair");
        setPhase("jump");
        setMoveDuration(0.38);
        setXPos(targetX);

        scheduleTransition(() => {
          setSprite("land_soft");
          setPhase("land");
          setMoveDuration(0);

          scheduleTransition(() => {
            isTransitioningRef.current = false;
            setFacingLeft(false);
            if (wasExplicitClick) {
              setSprite("excited");
              setPhase("idle_reaction");
              scheduleTransition(() => {
                setSprite("idle");
                setPhase("idle");
              }, 750);
            } else if (activeIndex === 0) {
              setSprite("wave_hello");
              setPhase("idle_reaction");
              scheduleTransition(() => {
                setSprite("idle");
                setPhase("idle");
              }, 1100);
            } else {
              setSprite("idle");
              setPhase("idle");
            }
          }, 160);
        }, 380);
      }, 90);
    } else {
      // Long Distance (2+ tabs): Crouch (80ms) -> Run Stride (460ms) -> Soft Land (160ms) -> Idle
      setSprite("crouch_ready");
      setPhase("crouch");
      setMoveDuration(0);

      const runMs = Math.min(550, 380 + distance * 42);

      scheduleTransition(() => {
        setSprite("run_stride");
        setPhase("run");
        setMoveDuration(runMs / 1000);
        setXPos(targetX);

        scheduleTransition(() => {
          setSprite("land_soft");
          setPhase("land");
          setMoveDuration(0);

          scheduleTransition(() => {
            isTransitioningRef.current = false;
            setFacingLeft(false);
            if (wasExplicitClick) {
              setSprite("excited");
              setPhase("idle_reaction");
              scheduleTransition(() => {
                setSprite("idle");
                setPhase("idle");
              }, 750);
            } else {
              setSprite("idle");
              setPhase("idle");
            }
          }, 160);
        }, runMs);
      }, 80);
    }
  }, [
    activeIndex,
    targetX,
    clickNavNonce,
    isMotionEnabled,
    clearTransitionTimers,
    clearIdleTimer,
    scheduleTransition,
  ]);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      clearTransitionTimers();
      clearIdleTimer();
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [clearTransitionTimers, clearIdleTimer]);

  // Direct Click Easter Egg on the Mascot itself
  const handleMascotClick = () => {
    if (!isMotionEnabled || isTransitioningRef.current) return;
    clearTransitionTimers();
    clearIdleTimer();

    const pick: MascotSpriteKey =
      Math.random() > 0.45 ? "shy_blush" : "excited";
    setSprite(pick);
    setPhase("click_reaction");

    scheduleTransition(() => {
      setSprite("idle");
      setPhase("idle");
    }, 1250);
  };

  if (targetX === null) return null;

  // Vertical arc & squash-stretch motion driven by current phase
  const verticalAnimate =
    !isMotionEnabled
      ? { y: 0, scaleY: 1 }
      : phase === "crouch"
        ? { y: 2, scaleY: 0.92 }
        : phase === "jump"
          ? { y: [0, -22, 0], scaleY: [0.95, 1.05, 1] }
          : phase === "run"
            ? { y: [0, -5, 0, -5, 0], scaleY: 1 }
            : phase === "land"
              ? { y: [0, 2, 0], scaleY: [1, 0.91, 1] }
              : phase === "click_reaction"
                ? { y: [0, -8, 0], scaleY: [1, 1.04, 1] }
                : { y: 0, scaleY: 1 };

  const verticalTransition =
    phase === "jump"
      ? { duration: 0.38, times: [0, 0.48, 1], ease: "easeInOut" as const }
      : phase === "run"
        ? { duration: Math.max(0.42, moveDuration), ease: "easeInOut" as const }
        : phase === "land"
          ? { duration: 0.16, ease: "easeOut" as const }
          : phase === "click_reaction"
            ? { duration: 0.34, ease: "easeOut" as const }
            : { duration: 0.09, ease: "easeOut" as const };

  return (
    <motion.div
      initial={false}
      animate={{ x: xPos }}
      transition={
        !isMotionEnabled || moveDuration === 0
          ? { duration: 0 }
          : { duration: moveDuration, ease: [0.22, 1, 0.36, 1] }
      }
      className="pointer-events-none absolute -top-[36px] left-0 z-20 -ml-[23px] h-[46px] w-[46px] select-none"
    >
      <motion.button
        type="button"
        onClick={handleMascotClick}
        aria-label="Interact with Chibi Mascot"
        title="Say hi to Zaidan's mascot!"
        animate={verticalAnimate}
        transition={verticalTransition}
        style={{ transformOrigin: "bottom center" }}
        className="pointer-events-auto relative block h-full w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A7D796]"
      >
        <div
          style={{
            transform: facingLeft ? "scaleX(-1)" : "scaleX(1)",
          }}
          className={cn(
            "h-full w-full transition-transform duration-150",
            isMotionEnabled && phase === "idle" && "animate-mascot-bob"
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT_SPRITE_PATHS[sprite]}
            alt=""
            draggable={false}
            className="h-full w-full object-contain object-bottom drop-shadow-[0_4px_12px_rgba(167,215,150,0.42)]"
          />
        </div>
      </motion.button>
    </motion.div>
  );
}

export default NavbarMascot;
