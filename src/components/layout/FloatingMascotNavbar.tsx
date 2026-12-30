"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { NavbarMascot } from "@/components/NavbarMascot";
import { MASCOT_SPRITE_PATHS, useMotion } from "@/context/MotionContext";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "works", label: "Project", href: "#works" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function FloatingMascotNavbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [clickNavNonce, setClickNavNonce] = useState<number>(0);
  const [tabCenters, setTabCenters] = useState<number[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const { scrollTo, isLockedRef } = useSmoothScroll();
  const { isMotionEnabled } = useMotion();

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeId)
  );

  // Track travel distance so mascot leap/stride and active highlight line share the exact same duration & easing
  const prevActiveIndexRef = useRef<number>(activeIndex);
  const travelDistance = Math.abs(activeIndex - prevActiveIndexRef.current);
  const syncedTravelDuration =
    travelDistance <= 1 ? 0.38 : Math.min(0.52, 0.36 + travelDistance * 0.045);

  useEffect(() => {
    prevActiveIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Measure ALL nav link horizontal centers up front so mascotX updates synchronously on the exact same render as activeIndex
  const measureAllTabCenters = useCallback(() => {
    const centers = NAV_ITEMS.map((_, idx) => {
      const el = linkRefs.current[idx];
      return el ? el.offsetLeft + el.offsetWidth / 2 : 0;
    });
    if (centers.some((c) => c > 0)) {
      setTabCenters(centers);
    }
  }, []);

  useEffect(() => {
    measureAllTabCenters();
    const navEl = navRef.current;
    if (!navEl) return;

    const ro = new ResizeObserver(() => measureAllTabCenters());
    ro.observe(navEl);
    window.addEventListener("resize", measureAllTabCenters, { passive: true });
    document.fonts?.ready.then(() => measureAllTabCenters());
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureAllTabCenters);
    };
  }, [measureAllTabCenters]);

  const mascotX = tabCenters[activeIndex] ?? null;

  useEffect(() => {
    let rafId = 0;

    const syncScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Keep navbar blur-free while scrolling through the Hero canopy; enable frosted gradient once approaching About
      setIsScrolled(scrollY > vh * 0.95);

      if (isLockedRef.current) return;

      if (scrollY < 40) {
        setActiveId("home");
        return;
      }

      const docHeight = document.documentElement.scrollHeight;
      if (scrollY + vh >= docHeight - 40) {
        setActiveId("contact");
        return;
      }

      // Deterministic geometric ScrollSpy (works accurately regardless of tall sticky sections)
      const probeY = vh * 0.38;
      let currentId: string = "home";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentId = item.id;
        }
      }

      setActiveId(currentId);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncScrollState);
    };

    syncScrollState();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isLockedRef]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    e.preventDefault();
    setActiveId(id);
    setHoveredIndex(null);
    setClickNavNonce((n) => n + 1);
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 px-5 pt-7 pb-3.5 transition-all duration-500 md:pt-8",
        isScrolled
          ? "bg-gradient-to-b from-[#111C16]/90 via-[#111C16]/55 to-transparent backdrop-blur-[6px]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between md:justify-center">
        {/* Desktop Frameless Floating Text Navigation + Animated Chibi Mascot + Underline Glow */}
        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative hidden items-center gap-8 md:flex"
        >
          {/* Animated 12-Sprite Chibi Mascot seated cleanly above the active link, synced 1:1 with highlight rhythm */}
          <NavbarMascot
            targetX={mascotX}
            activeIndex={activeIndex}
            hoveredIndex={hoveredIndex}
            clickNavNonce={clickNavNonce}
            travelDuration={syncedTravelDuration}
          />

          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeId === item.id;
            const isHovered = hoveredIndex === idx && !isActive;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                href={item.href}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                onClick={(e) => handleNavClick(e, item.id, item.href)}
                className={cn(
                  "group relative flex min-h-[40px] items-center py-1.5 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-none",
                  isActive
                    ? "text-[#A7D796] [text-shadow:0_2px_14px_rgba(167,215,150,0.65)]"
                    : "text-[#A5B8AE] hover:text-[#F2F5F0] hover:[text-shadow:0_2px_14px_rgba(167,215,150,0.55)]"
                )}
              >
                {/* Soft upward-radiating underlight cone on hover or active */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -inset-x-3 bottom-0 h-7 rounded-full bg-[radial-gradient(ellipse_at_bottom,rgba(167,215,150,0.34)_0%,rgba(167,215,150,0)_72%)] transition-opacity duration-300",
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-85"
                  )}
                />
                {/* Synchronized hover highlight line matching mascot point anticipation */}
                {isHovered && (
                  <motion.span
                    layoutId="nav-hover-underline"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] rounded-full bg-[#A7D796]/50 shadow-[0_0_10px_rgba(167,215,150,0.45)]"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      isMotionEnabled
                        ? {
                            duration: syncedTravelDuration,
                            ease: [0.22, 1, 0.36, 1],
                          }
                        : { duration: 0.2, ease: "easeOut" }
                    }
                    className="underline-glow-bar absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#A7D796]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Frameless Header Bar */}
        <div className="flex w-full items-center justify-between md:hidden">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home", "#home")}
            className="flex items-center gap-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                isMotionEnabled
                  ? MASCOT_SPRITE_PATHS.idle
                  : MASCOT_SPRITE_PATHS.sleepy_doze
              }
              alt=""
              aria-hidden="true"
              className="h-8 w-8 object-contain object-bottom drop-shadow-[0_2px_8px_rgba(167,215,150,0.35)]"
            />
            <span className="font-display text-sm font-extrabold tracking-tight text-[#F2F5F0]">
              ZAIDAN
            </span>
          </a>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Buka menu navigasi"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#A7D796]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Frameless Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            aria-label="Menu navigasi mobile"
            className="mx-auto mt-3 flex max-w-md flex-col gap-1 border-b border-[#2E463B] bg-[#111C16]/95 px-2 pb-4 backdrop-blur-xl md:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  className={cn(
                    "relative flex min-h-[44px] items-center justify-between px-3 text-sm font-semibold transition-colors",
                    isActive
                      ? "text-[#A7D796]"
                      : "text-[#A5B8AE] hover:text-[#F2F5F0]"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="underline-glow-bar h-[2px] w-8 rounded-full bg-[#A7D796]" />
                  )}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
