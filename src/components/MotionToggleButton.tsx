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
 * Floating Palette Motion-Toggle Button
 *
 * - Pixel-locked image swap between toggle_awake.png and toggle_sleep.png inside aspect-[969/869].
 * - Desktop (>= 768px): Frameless 76px fixed bottom-right with gentle float when awake & hover/focus tooltip.
 * - Mobile (< 768px): Compact 56px frosted pill with scroll-aware auto-dim (opacity 0.4, scale 0.92)
 *   and 1.6s floating tap feedback toast.
 */
export function MotionToggleButton({
  mobileVariant = "floating",
  className,
}: MotionToggleButtonProps) {
  const { isMotionEnabled, mounted, toggleMotion } = useMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [isMobileScrolling, setIsMobileScrolling] = useState(false);
  const [mobileToast, setMobileToast] = useState<string | null>(null);

  const scrollIdleTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  if (!mounted) return null;

  const handleToggle = () => {
    const nextState = !isMotionEnabled;
    toggleMotion();

    // Mobile tap feedback toast (1.6s)
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setMobileToast(
        nextState ? "✨ Interactive effects enabled" : "💤 Lite mode (clean & fast)"
      );
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setMobileToast(null);
      }, 1600);
    }
  };

  const showDesktopTooltip = hovered || focused;
  const tooltipText = isMotionEnabled
    ? "Effects: ON • Click for Lite mode"
    : "Lite Mode • Click to enable effects";

  const ariaLabel = isMotionEnabled
    ? "Interactive effects enabled. Click to switch to lightweight performance mode."
    : "Lightweight performance mode active. Click to enable interactive effects.";

  const isInlineHeader = mobileVariant === "inline-header";

  return (
    <div
      className={cn(
        isInlineHeader
          ? "relative inline-flex items-center md:fixed md:right-6 md:bottom-6 md:z-50"
          : "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 md:right-6 md:bottom-6",
        className
      )}
    >
      {/* Mobile Tap Feedback Toast */}
      <AnimatePresence>
        {mobileToast && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute right-0 bottom-full mb-2.5 whitespace-nowrap rounded-full border border-[#F2F5F0]/14 bg-[#111C16]/92 px-3 py-1.5 text-[11px] font-medium text-[#F2F5F0] shadow-xl backdrop-blur-md md:hidden"
          >
            {mobileToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Left-Side Minimalist Glass Tooltip */}
      <AnimatePresence>
        {showDesktopTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.18 }}
            role="tooltip"
            className="pointer-events-none absolute top-1/2 right-full mr-3.5 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-[#F2F5F0]/14 bg-[#111C16]/90 px-3.5 py-1.5 text-xs font-medium text-[#F2F5F0]/92 shadow-xl backdrop-blur-md md:block"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Switch Button */}
      <motion.button
        type="button"
        role="switch"
        aria-checked={isMotionEnabled}
        aria-label={ariaLabel}
        onClick={handleToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        animate={
          isMotionEnabled
            ? {
                y: [0, -4, 0],
              }
            : { y: 0 }
        }
        transition={
          isMotionEnabled
            ? {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : { duration: 0 }
        }
        whileHover={isMotionEnabled ? { scale: 1.07 } : undefined}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "group relative block cursor-pointer select-none transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]",
          // Mobile frosted compact container vs Desktop completely frameless
          "rounded-2xl border border-white/10 bg-black/35 p-1.5 shadow-lg backdrop-blur-md md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none",
          // Mobile scroll-aware auto-dim
          isMobileScrolling && !isInlineHeader
            ? "scale-[0.92] opacity-40 md:scale-100 md:opacity-100"
            : isMotionEnabled
              ? "opacity-100"
              : "opacity-85 hover:opacity-100"
        )}
      >
        {/* Pixel-Locked 969x869 Aspect Wrapper */}
        <span className="relative block aspect-[969/869] w-[56px] md:w-[76px]">
          {/* Awake State (Animations ON) */}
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

          {/* Sleep State (Animations OFF / Reduced Motion) */}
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
    </div>
  );
}

export default MotionToggleButton;
