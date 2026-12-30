"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { SPRING_NAV } from "@/lib/motion";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "works", label: "Project", href: "#works" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

function GhostMascot({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 42 38"
      fill="none"
      aria-hidden="true"
      className={cn(
        "h-6 w-7 drop-shadow-[0_4px_10px_rgba(167,215,150,0.4)]",
        className
      )}
    >
      <path
        d="M21 3C11.6 3 5 10.2 5 19.5V30.5C5 32.5 7.4 33.4 8.8 32L12 28.8L15.5 32.3C16.8 33.6 18.9 33.6 20.2 32.3L21 31.5L21.8 32.3C23.1 33.6 25.2 33.6 26.5 32.3L30 28.8L33.2 32C34.6 33.4 37 32.5 37 30.5V19.5C37 10.2 30.4 3 21 3Z"
        fill="#F2F5F0"
      />
      <circle cx="15.5" cy="17.5" r="2.3" fill="#111C16" />
      <circle cx="26.5" cy="17.5" r="2.3" fill="#111C16" />
      <ellipse cx="11.8" cy="21" rx="2.4" ry="1.4" fill="#A7D796" fillOpacity="0.92" />
      <ellipse cx="30.2" cy="21" rx="2.4" ry="1.4" fill="#A7D796" fillOpacity="0.92" />
    </svg>
  );
}

export function FloatingMascotNavbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollTo, isLockedRef } = useSmoothScroll();

  useEffect(() => {
    let rafId = 0;

    const syncScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Keep navbar blur-free while scrolling through the Hero canopy; enable frosted gradient once approaching About
      setIsScrolled(scrollY > vh * 0.95);

      if (isLockedRef.current) return;

      // Top & bottom edge anchors
      if (scrollY < 40) {
        setActiveId("home");
        return;
      }

      const docHeight = document.documentElement.scrollHeight;
      if (scrollY + vh >= docHeight - 40) {
        setActiveId("contact");
        return;
      }

      // Deterministic geometric ScrollSpy (works accurately regardless of tall sticky sections like 180vh Hero / 225vh About)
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
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 px-5 pt-5 pb-4 transition-all duration-500",
        isScrolled
          ? "bg-gradient-to-b from-[#111C16]/90 via-[#111C16]/55 to-transparent backdrop-blur-[6px]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between md:justify-center">
        {/* Desktop Frameless Floating Text Navigation + Underline Glow + Ghost Mascot */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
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
                {isActive && (
                  <>
                    <motion.span
                      layoutId="nav-mascot"
                      transition={SPRING_NAV}
                      className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2"
                    >
                      <GhostMascot />
                    </motion.span>
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={SPRING_NAV}
                      className="underline-glow-bar absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#A7D796]"
                    />
                  </>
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
            <GhostMascot className="h-6 w-7" />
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
              className="flex h-10 w-10 items-center justify-center text-[#A7D796] cursor-pointer"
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
                    "relative flex min-h-[44px] items-center justify-between px-2 py-2 text-sm font-semibold",
                    isActive ? "text-[#A7D796]" : "text-[#A5B8AE] hover:text-[#F2F5F0]"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="underline-glow-bar h-[2px] w-10 rounded-full bg-[#A7D796]" />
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
