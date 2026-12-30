"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MASCOT_TOGGLE_PATHS, useMotion } from "@/context/MotionContext";
import { cn } from "@/lib/cn";

export interface MotionToggleButtonProps {
  /** Allows switching mobile layout between floating bottom-right or inline navbar header */
  mobileVariant?: "floating" | "inline-header";
  className?: string;
}

/**
 * Draggable Floating Palette Motion-Toggle Button
 *
 * - Pixel-locked swap between toggle_awake.png and toggle_sleep.png inside aspect-[969/869].
 * - Freely draggable anywhere within the viewport (drag threshold prevents accidental toggles on drag).
 * - Tooltip ("Disable effect" / "Click to enable effect") appears ONLY while hovered or briefly on click,
 *   and disappears cleanly once the pointer leaves.
 */
export function MotionToggleButton({
  mobileVariant = "floating",
  className,
}: MotionToggleButtonProps) {
  const { isMotionEnabled, mounted, toggleMotion } = useMotion();
  const [hovered, setHovered] = useState(false);
  const [clickTipVisible, setClickTipVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobileScrolling, setIsMobileScrolling] = useState(false);
  const [bounds, setBounds] = useState({ left: -1200, right: 0, top: -700, bottom: 0 });

  const wasDraggedRef = useRef(false);
  const scrollIdleTimerRef = useRef<number | null>(null);
  const clickTipTimerRef = useRef<number | null>(null);

  // Compute safe viewport drag constraints dynamically
  useEffect(() => {
    const updateBounds = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const btnW = vw >= 768 ? 76 : 68;
      const btnH = vw >= 768 ? 68 : 62;
      const pad = 16;
      setBounds({
        left: -(vw - btnW - pad * 2),
        right: 0,
        top: -(vh - btnH - pad * 2),
        bottom: 0,
      });
    };
    updateBounds();
    window.addEventListener("resize", updateBounds, { passive: true });
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  // Mobile scroll-aware auto-dim (restores 350ms after scrolling stops)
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

  if (!mounted) return null;

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Do not toggle when releasing a drag gesture
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }

    // Prevent mouse-click focus from keeping tooltip stuck after pointer leaves
    e.currentTarget.blur();
    toggleMotion();

    // Show crisp status text briefly on click/tap, then auto-hide cleanly
    setClickTipVisible(true);
    if (clickTipTimerRef.current !== null) {
      window.clearTimeout(clickTipTimerRef.current);
    }
    clickTipTimerRef.current = window.setTimeout(() => {
      setClickTipVisible(false);
    }, 1500);
  };

  const labelText = isMotionEnabled
    ? "Disable effect"
    : "Click to enable effect";

  const showLabel = !isDragging && (hovered || clickTipVisible);
  const isInlineHeader = mobileVariant === "inline-header";

  return (
    <motion.div
      drag={!isInlineHeader}
      dragConstraints={bounds}
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        wasDraggedRef.current = true;
        setIsDragging(true);
        setHovered(false);
        setClickTipVisible(false);
      }}
      onDragEnd={() => {
        setIsDragging(false);
        window.setTimeout(() => {
          wasDraggedRef.current = false;
        }, 120);
      }}
      className={cn(
        isInlineHeader
          ? "relative inline-flex items-center md:fixed md:right-6 md:bottom-6 md:z-50"
          : "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 touch-none md:right-6 md:bottom-6",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className
      )}
    >
      {/* Minimalist Tooltip: appears ONLY on hover or briefly after click, hides cleanly when left */}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            role="tooltip"
            className="pointer-events-none absolute right-0 bottom-full mb-2.5 whitespace-nowrap rounded-full border border-[#F2F5F0]/14 bg-[#111C16]/92 px-3.5 py-1.5 text-xs font-medium text-[#F2F5F0]/92 shadow-xl backdrop-blur-md md:top-1/2 md:right-full md:bottom-auto md:mb-0 md:mr-3.5 md:-translate-y-1/2"
          >
            {labelText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Switch Button */}
      <motion.button
        type="button"
        role="switch"
        aria-checked={isMotionEnabled}
        aria-label={labelText}
        onClick={handleToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setClickTipVisible(false);
        }}
        animate={
          isMotionEnabled && !isDragging
            ? { y: [0, -4, 0] }
            : { y: 0 }
        }
        transition={
          isMotionEnabled && !isDragging
            ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.15 }
        }
        whileHover={isMotionEnabled && !isDragging ? { scale: 1.07 } : undefined}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "group relative block select-none transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]",
          isDragging ? "cursor-grabbing" : "cursor-pointer",
          // Mobile frosted compact container vs Desktop completely frameless
          "rounded-2xl border border-white/10 bg-black/35 p-1.5 shadow-lg backdrop-blur-md md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none",
          // Mobile scroll-aware auto-dim
          isMobileScrolling && !isInlineHeader && !isDragging
            ? "scale-[0.92] opacity-40 md:scale-100 md:opacity-100"
            : isMotionEnabled
              ? "opacity-100"
              : "opacity-85 hover:opacity-100"
        )}
      >
        {/* Pixel-Locked 969x869 Aspect Wrapper */}
        <span className="relative block aspect-[969/869] w-[56px] md:w-[76px]">
          {/* Awake State (Effects ON) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT_TOGGLE_PATHS.awake}
            alt=""
            draggable={false}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)] transition-opacity duration-200",
              isMotionEnabled ? "opacity-100" : "opacity-0"
            )}
          />

          {/* Sleep State (Heavy Effects OFF) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={MASCOT_TOGGLE_PATHS.sleep}
            alt=""
            draggable={false}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)] transition-opacity duration-200",
              isMotionEnabled ? "opacity-0" : "opacity-100"
            )}
          />
        </span>
      </motion.button>
    </motion.div>
  );
}

export default MotionToggleButton;
