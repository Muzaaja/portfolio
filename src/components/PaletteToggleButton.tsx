"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { MASCOT_TOGGLE_PATHS, useMotion } from "@/context/MotionContext";
import { cn } from "@/lib/cn";

export interface PaletteToggleButtonProps {
  /** Optional mobile placement mode */
  mobileVariant?: "floating" | "inline-header";
  className?: string;
}

const SESSION_POS_KEY = "portfolio-palette-dock-v2";
const DRAG_THRESHOLD_PX = 6;
const DOCK_SPRING = { type: "spring" as const, stiffness: 380, damping: 22 };

type DockSide = "left" | "right";

interface StoredDock {
  side: DockSide;
  yRatio: number; // 0..1 vertical ratio across safe range
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Interactive Draggable 3-State Palette Motion-Toggle
 *
 * - 3 pixel-locked states inside aspect-[969/869]:
 *   1) isDragging -> toggle_drag.png (panicked clutching with velocity tilt & nervous micro-jitter)
 *   2) isMotionEnabled -> toggle_awake.png (awake & gently floating)
 *   3) !isMotionEnabled -> toggle_sleep.png (calm sleeping)
 * - < 6px movement = click/tap toggle (with celebratory wake hop); >= 6px = drag without toggling.
 * - Magnetic edge docking smoothly springs to nearest left/right viewport edge on release,
 *   preserving vertical y and adapting tooltip side dynamically.
 */
export function PaletteToggleButton({
  mobileVariant = "floating",
  className,
}: PaletteToggleButtonProps) {
  const { isMotionEnabled, mounted, toggleMotion } = useMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dragTilt = useMotionValue(0);

  const [dockSide, setDockSide] = useState<DockSide>("right");
  const [isDragging, setIsDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clickTipVisible, setClickTipVisible] = useState(false);
  const [wakeHopNonce, setWakeHopNonce] = useState(0);
  const [isMobileScrolling, setIsMobileScrolling] = useState(false);
  const [posReady, setPosReady] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const dragStateRef = useRef({
    pointerId: -1,
    active: false,
    dragging: false,
    startClientX: 0,
    startClientY: 0,
    startX: 0,
    startY: 0,
    lastClientX: 0,
    lastTime: 0,
  });

  const scrollIdleTimerRef = useRef<number | null>(null);
  const clickTipTimerRef = useRef<number | null>(null);

  const getGeometry = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isDesktop = vw >= 768;
    const btnW = isDesktop ? 78 : 70; // includes mobile pill padding
    const btnH = isDesktop ? 70 : 64;
    const edgePad = isDesktop ? 24 : 16;
    const topSafe = isDesktop ? 76 : 68;
    const bottomSafe = isDesktop ? 24 : 20;
    const minX = edgePad;
    const maxX = Math.max(edgePad, vw - btnW - edgePad);
    const minY = topSafe;
    const maxY = Math.max(topSafe, vh - btnH - bottomSafe);
    return { vw, vh, isDesktop, btnW, btnH, minX, maxX, minY, maxY };
  }, []);

  // Initialize docked position (restore from sessionStorage if present, else bottom-right)
  useEffect(() => {
    if (!mounted || mobileVariant === "inline-header") return;

    const applyInitialOrResizedPosition = (isInitial: boolean) => {
      const { minX, maxX, minY, maxY } = getGeometry();
      let side: DockSide = dockSide;
      let targetY = maxY;

      if (isInitial) {
        try {
          const raw = window.sessionStorage.getItem(SESSION_POS_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as StoredDock;
            if (parsed.side === "left" || parsed.side === "right") {
              side = parsed.side;
            }
            if (typeof parsed.yRatio === "number" && Number.isFinite(parsed.yRatio)) {
              targetY = minY + clamp(parsed.yRatio, 0, 1) * (maxY - minY);
            }
          }
        } catch {
          // Ignore storage errors
        }
        setDockSide(side);
      } else {
        targetY = clamp(y.get(), minY, maxY);
      }

      const targetX = side === "left" ? minX : maxX;
      x.set(targetX);
      y.set(targetY);
      if (isInitial) setPosReady(true);
    };

    applyInitialOrResizedPosition(true);

    const onResize = () => applyInitialOrResizedPosition(false);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, mobileVariant, getGeometry]);

  // Mobile scroll-aware auto-dim (opacity-40 scale-90 while scrolling, restores 350ms after stop)
  useEffect(() => {
    if (mobileVariant !== "floating") return;

    const onScroll = () => {
      if (window.innerWidth >= 768) return;
      setIsMobileScrolling(true);
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      scrollIdleTimerRef.current = window.setTimeout(() => {
        setIsMobileScrolling(false);
      }, 350);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
    };
  }, [mobileVariant]);

  useEffect(() => {
    return () => {
      if (clickTipTimerRef.current !== null) {
        window.clearTimeout(clickTipTimerRef.current);
      }
    };
  }, []);

  const triggerToggleAction = useCallback(
    (blurTarget?: HTMLElement | null) => {
      const nextEnabled = !isMotionEnabled;
      blurTarget?.blur();
      toggleMotion();

      if (nextEnabled) {
        setWakeHopNonce((n) => n + 1);
      }

      setClickTipVisible(true);
      if (clickTipTimerRef.current !== null) {
        window.clearTimeout(clickTipTimerRef.current);
      }
      clickTipTimerRef.current = window.setTimeout(() => {
        setClickTipVisible(false);
      }, 1500);
    },
    [isMotionEnabled, toggleMotion]
  );

  // Native pointer drag + < 6px click discrimination + velocity tilt + magnetic edge docking
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (mobileVariant === "inline-header" || e.button !== 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      active: true,
      dragging: false,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: x.get(),
      startY: y.get(),
      lastClientX: e.clientX,
      lastTime: performance.now(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const ds = dragStateRef.current;
    if (!ds.active || ds.pointerId !== e.pointerId) return;

    const dx = e.clientX - ds.startClientX;
    const dy = e.clientY - ds.startClientY;

    if (!ds.dragging && Math.hypot(dx, dy) >= DRAG_THRESHOLD_PX) {
      ds.dragging = true;
      setIsDragging(true);
      setHovered(false);
      setClickTipVisible(false);
    }

    if (!ds.dragging) return;

    const { minX, maxX, minY, maxY } = getGeometry();
    const padMinX = 16;
    const padMaxX = Math.max(16, window.innerWidth - (window.innerWidth >= 768 ? 78 : 70) - 16);
    const padMinY = 16;
    const padMaxY = Math.max(16, window.innerHeight - (window.innerWidth >= 768 ? 70 : 64) - 16);

    const nextX = clamp(ds.startX + dx, Math.min(minX, padMinX), Math.max(maxX, padMaxX));
    const nextY = clamp(ds.startY + dy, Math.min(minY, padMinY), Math.max(maxY, padMaxY));
    x.set(nextX);
    y.set(nextY);

    // Velocity-driven dynamic tilt: clamp(velocityX * 0.04, -14deg, 14deg)
    const now = performance.now();
    const dtSec = Math.max(0.008, (now - ds.lastTime) / 1000);
    const velocityX = (e.clientX - ds.lastClientX) / dtSec;
    dragTilt.set(clamp(velocityX * 0.04, -14, 14));

    ds.lastClientX = e.clientX;
    ds.lastTime = now;
  };

  const finishPointer = (e: React.PointerEvent<HTMLButtonElement>, cancelled = false) => {
    const ds = dragStateRef.current;
    if (!ds.active || ds.pointerId !== e.pointerId) return;

    ds.active = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if capture already released
    }

    if (ds.dragging) {
      ds.dragging = false;
      setIsDragging(false);
      animate(dragTilt, 0, DOCK_SPRING);

      // Magnetic Edge Docking: spring horizontally to nearest left/right edge while keeping clamped vertical y
      const { vw, btnW, minX, maxX, minY, maxY } = getGeometry();
      const centerX = x.get() + btnW / 2;
      const nearestSide: DockSide = centerX < vw / 2 ? "left" : "right";
      const targetX = nearestSide === "left" ? minX : maxX;
      const targetY = clamp(y.get(), minY, maxY);

      setDockSide(nearestSide);
      animate(x, targetX, DOCK_SPRING);
      animate(y, targetY, DOCK_SPRING);

      try {
        const yRatio = maxY > minY ? (targetY - minY) / (maxY - minY) : 1;
        const payload: StoredDock = { side: nearestSide, yRatio };
        window.sessionStorage.setItem(SESSION_POS_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage errors
      }
      return;
    }

    if (!cancelled) {
      triggerToggleAction(e.currentTarget);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerToggleAction();
    }
  };

  if (!mounted) return null;
  if (mobileVariant === "floating" && !posReady) return null;

  const labelText = isMotionEnabled ? "Disable effect" : "Click to enable effect";
  const showTooltip = !isDragging && (hovered || clickTipVisible);

  // Active sprite priority: 1) Dragging (panicked), 2) Awake, 3) Sleep
  const activeVisual: "drag" | "awake" | "sleep" = isDragging
    ? "drag"
    : isMotionEnabled
      ? "awake"
      : "sleep";

  return (
    <motion.div
      style={
        mobileVariant === "floating"
          ? {
              x,
              y,
              rotate: dragTilt,
            }
          : undefined
      }
      className={cn(
        mobileVariant === "floating"
          ? "fixed top-0 left-0 z-50 will-change-transform"
          : "relative inline-flex items-center",
        className
      )}
    >
      {/* Dynamic Edge-Aware Minimalist Tooltip (flips left/right away from docked screen edge) */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: dockSide === "right" ? 6 : -6, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dockSide === "right" ? 6 : -6, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            role="tooltip"
            className={cn(
              "pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#F2F5F0]/14 bg-[#111C16]/92 px-3.5 py-1.5 text-xs font-medium text-[#F2F5F0]/92 shadow-xl backdrop-blur-md",
              dockSide === "right" ? "right-full mr-3" : "left-full ml-3"
            )}
          >
            {labelText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible 3-State Draggable Switch Button */}
      <motion.button
        ref={buttonRef}
        type="button"
        role="switch"
        aria-checked={isMotionEnabled}
        aria-label={labelText}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishPointer(e, false)}
        onPointerCancel={(e) => finishPointer(e, true)}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => {
          if (!isDragging) setHovered(true);
        }}
        onMouseLeave={() => {
          setHovered(false);
          setClickTipVisible(false);
        }}
        animate={
          isDragging
            ? {
                scale: 1.08,
                x: [-1.4, 1.4, -1.2, 1.2, 0],
                y: [0, -1.2, 1.2, -0.8, 0],
              }
            : isMotionEnabled
              ? {
                  scale: 1,
                  x: 0,
                  y: [0, -4, 0],
                }
              : { scale: 1, x: 0, y: 0 }
        }
        transition={
          isDragging
            ? {
                scale: { duration: 0.14 },
                x: { duration: 0.24, repeat: Infinity, ease: "linear" },
                y: { duration: 0.22, repeat: Infinity, ease: "linear" },
              }
            : isMotionEnabled
              ? {
                  scale: DOCK_SPRING,
                  x: { duration: 0.15 },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                }
              : { duration: 0.2 }
        }
        whileHover={!isDragging && isMotionEnabled ? { scale: 1.07 } : undefined}
        className={cn(
          "group relative block touch-none select-none transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          // Mobile subtle translucent pill vs Desktop completely frameless
          "rounded-2xl border border-white/10 bg-black/30 p-1.5 shadow-lg backdrop-blur-md md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none",
          // Mobile scroll-aware auto-dim
          isMobileScrolling && !isDragging && mobileVariant === "floating"
            ? "scale-90 opacity-40 md:scale-100 md:opacity-100"
            : isMotionEnabled || isDragging
              ? "opacity-100"
              : "opacity-85 hover:opacity-100"
        )}
      >
        {/* Celebratory wake-up hop wrapper */}
        <motion.span
          key={wakeHopNonce}
          initial={wakeHopNonce > 0 ? { scale: 1, y: 0 } : false}
          animate={
            wakeHopNonce > 0
              ? { scale: [1, 1.14, 1], y: [0, -8, 0] }
              : undefined
          }
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="relative block aspect-[969/869] w-[58px] md:w-[78px]"
        >
          {/* 1. Awake State */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT_TOGGLE_PATHS.awake}
            alt=""
            draggable={false}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-150 select-none",
              "drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]",
              activeVisual === "awake" ? "opacity-100" : "opacity-0"
            )}
          />

          {/* 2. Sleep State */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT_TOGGLE_PATHS.sleep}
            alt=""
            draggable={false}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-150 select-none",
              "drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]",
              activeVisual === "sleep" ? "opacity-100" : "opacity-0"
            )}
          />

          {/* 3. Panicked Drag State (lifted & deeper shadow while clutched) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT_TOGGLE_PATHS.drag}
            alt=""
            draggable={false}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-100 select-none",
              "drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]",
              activeVisual === "drag" ? "opacity-100" : "opacity-0"
            )}
          />
        </motion.span>
      </motion.button>
    </motion.div>
  );
}

export default PaletteToggleButton;
