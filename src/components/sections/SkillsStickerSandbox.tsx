"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Matter from "matter-js";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Orbit,
  RotateCcw,
  X,
} from "lucide-react";
import { TECH_LOGOS, type TechLogoSpec } from "@/components/icons/TechLogos";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { isFinePointer, isReducedMotion, MOTION_TRANSITION } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Interactive Skills Die-Cut Sticker Sandbox (#skills).
 * - Frameless full-width canvas sitting directly on #111C16 + topographic background
 * - 14 oversized pure SVG logos styled like tactile die-cut vinyl stickers
 * - Clicking any sticker opens a sleek, non-intrusive floating Detail Inspector explaining:
 *   (1) Apa itu, (2) Skill yang saya miliki, (3) Hubungan & proyek terkait
 * - Matter.MouseConstraint grab/throw/collide on desktop (wheel listeners stripped for Lenis!)
 */
export function SkillsStickerSandbox() {
  const { profile } = PORTFOLIO_DATA;

  const canvasRef = useRef<HTMLDivElement>(null);
  const logoDomRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const engineRef = useRef<Matter.Engine | null>(null);
  const dragMovedRef = useRef(false);

  const [zeroG, setZeroG] = useState(false);
  const [dropSeed, setDropSeed] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredLogo, setHoveredLogo] = useState<TechLogoSpec | null>(null);
  const [selectedLogo, setSelectedLogo] = useState<TechLogoSpec | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const liveInspectorLogo = hoveredLogo ?? selectedLogo;

  // Toggle Zero-G / Gravity (1G) live without resetting positions
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    if (zeroG) {
      engine.gravity.y = 0;
      engine.enableSleeping = false;
      for (const body of bodiesRef.current) {
        Matter.Sleeping.set(body, false);
        const vx = (Math.random() - 0.5) * 3.0;
        const vy = -1.2 - Math.random() * 2.0;
        Matter.Body.setVelocity(body, { x: vx, y: vy });
        Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.04);
      }
    } else {
      engine.gravity.y = 1.05;
      engine.enableSleeping = true;
      for (const body of bodiesRef.current) {
        Matter.Sleeping.set(body, false);
      }
    }
  }, [zeroG]);

  // Core Matter.js physics lifecycle (zero memory leaks)
  useEffect(() => {
    const isRed = isReducedMotion();
    const mobile = window.innerWidth < 768;
    const fine = isFinePointer();
    setReduced(isRed);
    setIsMobile(mobile);

    if (isRed || !canvasRef.current) return;

    const container = canvasRef.current;
    let width = container.clientWidth || 1200;
    let height = container.clientHeight || (mobile ? 400 : 520);

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
      enableSleeping: true,
    });
    engineRef.current = engine;

    const wallThick = 80;
    const buildBounds = (w: number, h: number) => {
      const inset = Math.max(16, (w - 1280) / 2);
      return [
        Matter.Bodies.rectangle(w / 2, h + wallThick / 2, w + 200, wallThick, {
          isStatic: true,
          label: "floor",
        }),
        Matter.Bodies.rectangle(w / 2, -wallThick * 2.8, w + 200, wallThick, {
          isStatic: true,
          label: "ceiling",
        }),
        Matter.Bodies.rectangle(inset - wallThick / 2, h / 2, wallThick, h * 4, {
          isStatic: true,
          label: "wall-left",
        }),
        Matter.Bodies.rectangle(w - inset + wallThick / 2, h / 2, wallThick, h * 4, {
          isStatic: true,
          label: "wall-right",
        }),
      ];
    };

    let walls = buildBounds(width, height);
    Matter.Composite.add(engine.world, walls);

    const insetX = Math.max(24, (width - 1280) / 2);
    const usableW = Math.max(280, width - insetX * 2);

    const bodies = TECH_LOGOS.map((logo, idx) => {
      const size = mobile ? logo.mobileSize : logo.desktopSize;
      const radius = size * 0.45;
      const cols = mobile ? 4 : 7;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x =
        insetX +
        (usableW / cols) * (col + 0.5) +
        ((idx % 3) - 1) * (mobile ? 8 : 16);
      const y = -50 - row * (size + 36) - (idx % 4) * 28;

      return Matter.Bodies.circle(x, y, radius, {
        label: logo.id,
        restitution: 0.52,
        friction: 0.35,
        frictionAir: 0.015,
        angle: ((idx % 5) - 2) * 0.18,
      });
    });

    bodiesRef.current = bodies;
    Matter.Composite.add(engine.world, bodies);

    let mouseConstraint: Matter.MouseConstraint | null = null;
    let mouse: Matter.Mouse | null = null;

    if (fine) {
      mouse = Matter.Mouse.create(container);
      // Strip wheel listeners so Lenis smooth scrolling is NEVER hijacked
      const mouseWheelHandler = (mouse as unknown as { mousewheel?: EventListener })
        .mousewheel;
      if (mouseWheelHandler) {
        mouse.element.removeEventListener("wheel", mouseWheelHandler);
        mouse.element.removeEventListener("mousewheel", mouseWheelHandler);
        mouse.element.removeEventListener("DOMMouseScroll", mouseWheelHandler);
      }

      mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.22,
          render: { visible: false },
        },
      });
      Matter.Composite.add(engine.world, mouseConstraint);

      Matter.Events.on(
        mouseConstraint,
        "startdrag",
        (event: Matter.IEvent<Matter.MouseConstraint>) => {
          const dragged = (event as unknown as { body?: Matter.Body }).body;
          if (!dragged) return;
          dragMovedRef.current = false;
          Matter.Sleeping.set(dragged, false);
          const found = TECH_LOGOS.find((l) => l.id === dragged.label) ?? null;
          if (found) {
            setDraggingId(found.id);
            setHoveredLogo(found);
          }
        }
      );

      Matter.Events.on(mouseConstraint, "mousemove", () => {
        if (mouseConstraint?.body) {
          dragMovedRef.current = true;
        }
      });

      Matter.Events.on(mouseConstraint, "enddrag", () => {
        setDraggingId(null);
      });
    }

    let isVisible = false;
    let rafId = 0;

    const tick = () => {
      if (isVisible) {
        Matter.Engine.update(engine, 1000 / 60);
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          const el = logoDomRefs.current[i];
          if (!el) continue;
          const size = mobile ? TECH_LOGOS[i].mobileSize : TECH_LOGOS[i].desktopSize;
          el.style.transform = `translate3d(${b.position.x - size / 2}px, ${b.position.y - size / 2}px, 0) rotate(${b.angle}rad)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObs = new ResizeObserver(() => {
      if (!canvasRef.current) return;
      width = canvasRef.current.clientWidth || 1200;
      height = canvasRef.current.clientHeight || (mobile ? 400 : 520);
      Matter.Composite.remove(engine.world, walls);
      walls = buildBounds(width, height);
      Matter.Composite.add(engine.world, walls);
      for (const b of bodies) Matter.Sleeping.set(b, false);
    });
    resizeObs.observe(container);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      if (mouseConstraint) {
        Matter.Events.off(mouseConstraint, "startdrag");
        Matter.Events.off(mouseConstraint, "mousemove");
        Matter.Events.off(mouseConstraint, "enddrag");
        Matter.Composite.remove(engine.world, mouseConstraint);
      }
      if (mouse) {
        Matter.Mouse.clearSourceEvents(mouse);
      }
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      engineRef.current = null;
      bodiesRef.current = [];
    };
  }, [dropSeed]);

  const handleRedrop = useCallback(() => {
    setZeroG(false);
    setHoveredLogo(null);
    setSelectedLogo(null);
    setDropSeed((s) => s + 1);
  }, []);

  const handleStickerClick = useCallback(
    (logo: TechLogoSpec, index: number) => {
      // Open/toggle skill explanation panel
      setSelectedLogo((prev) => (prev?.id === logo.id ? null : logo));
      const body = bodiesRef.current[index];
      if (!body) return;
      Matter.Sleeping.set(body, false);
      // Gentle playful pop when clicked/tapped
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 3.5,
        y: -6.2,
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12);
    },
    []
  );

  return (
    <section
      id="skills"
      aria-label="Interactive Tech Stack Stickers"
      className="bg-topo-pattern relative w-full scroll-mt-24 bg-[#111C16] pt-12 pb-6"
    >
      {/* TOP MINIMAL FRAMELESS BAR (Dynamic Live Inspector + Zero-G / Re-Drop Controls) */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:px-16">
        <div className="min-h-[52px]">
          <div className="min-h-[22px] overflow-hidden">
            <AnimatePresence mode="wait">
              {liveInspectorLogo ? (
                <motion.p
                  key={liveInspectorLogo.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={MOTION_TRANSITION}
                  className="font-mono text-xs font-bold tracking-[0.14em] text-[#F2F5F0] uppercase sm:text-sm"
                >
                  <span className="text-[#A7D796]">{liveInspectorLogo.name}</span>
                  <span className="mx-2 text-[#2E463B]">—</span>
                  <span className="font-medium tracking-normal text-[#A5B8AE] normal-case">
                    {liveInspectorLogo.category}
                  </span>
                </motion.p>
              ) : (
                <motion.p
                  key="default-inspector"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={MOTION_TRANSITION}
                  className="font-mono text-xs font-bold tracking-[0.18em] text-[#A7D796] uppercase"
                >
                  02 // CORE TOOLKIT &amp; SKILLS STICKERS
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#F2F5F0] sm:text-3xl">
            Click or Toss Any Sticker to Inspect
          </h2>
        </div>

        {/* Frameless Glowing-Underline Controls */}
        <div className="flex items-center gap-7">
          <button
            type="button"
            aria-pressed={zeroG}
            onClick={() => setZeroG((z) => !z)}
            className={cn(
              "group relative inline-flex min-h-[44px] items-center gap-2 bg-transparent px-1 py-2 font-mono text-xs font-bold tracking-wide transition-colors focus-visible:outline-none cursor-pointer",
              zeroG ? "text-[#A7D796]" : "text-[#A5B8AE] hover:text-[#F2F5F0]"
            )}
          >
            {zeroG ? (
              <ArrowDownToLine className="h-4 w-4 text-[#A7D796]" />
            ) : (
              <Orbit className="h-4 w-4 text-[#67B7C4]" />
            )}
            <span>{zeroG ? "Gravity (1G)" : "Zero-G"}</span>
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute right-0 bottom-1.5 left-0 h-[2px] origin-left rounded-full transition-all duration-300",
                zeroG
                  ? "scale-x-100 bg-[#A7D796] opacity-100 underline-glow-bar"
                  : "scale-x-0 bg-[#A7D796] opacity-0 group-hover:scale-x-100 group-hover:opacity-65 group-active:scale-x-100 group-active:opacity-100 group-active:underline-glow-bar"
              )}
            />
          </button>

          <button
            type="button"
            onClick={handleRedrop}
            className="group relative inline-flex min-h-[44px] items-center gap-2 bg-transparent px-1 py-2 font-mono text-xs font-bold tracking-wide text-[#A5B8AE] transition-colors hover:text-[#F2F5F0] focus-visible:outline-none cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#A7D796]" />
            <span>Re-Drop</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-1.5 left-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#A7D796] opacity-0 transition-all duration-300 group-hover:scale-x-100 group-hover:opacity-65 group-active:scale-x-100 group-active:opacity-100 group-active:underline-glow-bar"
            />
          </button>
        </div>
      </div>

      {/* FRAMELESS FULL-WIDTH DIE-CUT STICKER PHYSICS CANVAS */}
      <div
        ref={canvasRef}
        className={cn(
          "relative mt-2 w-full overflow-hidden border-b border-[#2E463B]/80",
          reduced ? "min-h-[400px] py-14" : "h-[430px] sm:h-[540px]",
          draggingId ? "cursor-grabbing" : "cursor-default"
        )}
      >
        {/* Giant Subtle Watermark Behind Stickers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <span className="font-display text-[84px] leading-none font-extrabold tracking-[-0.04em] text-[#F2F5F0]/[0.045] sm:text-[164px] lg:text-[220px]">
            {profile.brandMark}
          </span>
        </div>

        {/* FLOATING SKILL DETAIL INSPECTOR (Opens on Sticker Click — Never pushes page vertically!) */}
        <AnimatePresence>
          {selectedLogo && (
            <motion.aside
              key={selectedLogo.id}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={MOTION_TRANSITION}
              aria-label={`Detail keahlian ${selectedLogo.name}`}
              className="absolute top-4 right-5 left-5 z-30 mx-auto max-w-2xl rounded-2xl border border-[#2E463B] bg-[#14211A]/92 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:right-auto sm:left-8 lg:left-16"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <selectedLogo.Icon
                    size={28}
                    style={{ color: selectedLogo.color }}
                    className="shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#F2F5F0]">
                      {selectedLogo.name}
                    </h3>
                    <p className="font-mono text-[11px] font-medium text-[#67B7C4]">
                      {selectedLogo.category}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLogo(null)}
                  aria-label="Tutup detail skill"
                  className="flex h-8 w-8 items-center justify-center text-[#A5B8AE] transition hover:text-[#A7D796] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 text-xs leading-relaxed sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-wider text-[#A7D796] uppercase">
                    Apa Itu?
                  </p>
                  <p className="mt-1 text-[#D6E2DC]">{selectedLogo.whatItIs}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-wider text-[#67B7C4] uppercase">
                    Skill yang Saya Miliki
                  </p>
                  <p className="mt-1 text-[#D6E2DC]">{selectedLogo.mySkill}</p>
                </div>
              </div>

              <div className="mt-3.5 border-t border-[#2E463B]/70 pt-3">
                <p className="font-mono text-[10px] font-bold tracking-wider text-[#A5B8AE] uppercase">
                  Hubungan &amp; Proyek Terkait
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A5B8AE]">
                  {selectedLogo.relation}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-4">
                  {selectedLogo.relatedProjects.map((proj) =>
                    proj.slug ? (
                      <Link
                        key={proj.label}
                        href={`/project/${proj.slug}`}
                        className="group relative inline-flex items-center gap-1 py-0.5 font-mono text-[11px] font-bold text-[#A7D796] hover:text-[#F2F5F0]"
                      >
                        <span>{proj.label}</span>
                        <ArrowUpRight className="h-3 w-3" />
                        <span className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#A7D796] transition-transform duration-300 group-hover:scale-x-100" />
                      </Link>
                    ) : (
                      <span
                        key={proj.label}
                        className="font-mono text-[11px] font-medium text-[#67B7C4]"
                      >
                        · {proj.label}
                      </span>
                    )
                  )}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Reduced Motion Fallback: Static Frameless Die-Cut Sticker Grid */}
        {reduced ? (
          <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-10 px-6">
            {TECH_LOGOS.map((logo) => {
              const Icon = logo.Icon;
              const isAct = selectedLogo?.id === logo.id || hoveredLogo?.id === logo.id;
              return (
                <button
                  key={logo.id}
                  type="button"
                  onMouseEnter={() => setHoveredLogo(logo)}
                  onMouseLeave={() => setHoveredLogo(null)}
                  onClick={() =>
                    setSelectedLogo((prev) => (prev?.id === logo.id ? null : logo))
                  }
                  aria-label={`${logo.name} — klik untuk detail skill`}
                  className="group relative flex items-center justify-center bg-transparent p-2 transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796] cursor-pointer"
                >
                  <Icon
                    size={isMobile ? logo.mobileSize : logo.desktopSize}
                    style={{
                      color: logo.color,
                      filter:
                        "drop-shadow(0 0 2px rgba(242,245,240,0.65)) drop-shadow(0 14px 24px rgba(0,0,0,0.45))",
                    }}
                    className={cn(
                      "relative z-10 transition-opacity",
                      isAct ? "opacity-100" : "opacity-90"
                    )}
                  />
                </button>
              );
            })}
          </div>
        ) : (
          /* Live HiDPI DOM-Synced Matter.js Die-Cut Vector Stickers */
          <div className="pointer-events-none absolute inset-0 z-10">
            {TECH_LOGOS.map((logo, idx) => {
              const Icon = logo.Icon;
              const size = isMobile ? logo.mobileSize : logo.desktopSize;
              const isFocused =
                hoveredLogo?.id === logo.id ||
                selectedLogo?.id === logo.id ||
                draggingId === logo.id;

              return (
                <div
                  key={logo.id}
                  ref={(el) => {
                    logoDomRefs.current[idx] = el;
                  }}
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    transform: "translate3d(-300px, -300px, 0)",
                  }}
                  onMouseEnter={() => setHoveredLogo(logo)}
                  onMouseLeave={() => {
                    if (draggingId !== logo.id) setHoveredLogo(null);
                  }}
                  onClick={() => {
                    if (dragMovedRef.current) return;
                    handleStickerClick(logo, idx);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selectedLogo?.id === logo.id}
                  aria-label={`${logo.name} — ${logo.category}. Klik untuk penjelasan skill.`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleStickerClick(logo, idx);
                    }
                  }}
                  className={cn(
                    "pointer-events-auto absolute top-0 left-0 flex items-center justify-center will-change-transform select-none focus-visible:outline-none",
                    draggingId === logo.id ? "cursor-grabbing z-20" : "cursor-grab"
                  )}
                >
                  {/* Soft Radial Nature Halo on Hover / Selected / Drag */}
                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle, ${logo.halo}48 0%, transparent 70%)`,
                    }}
                    className={cn(
                      "pointer-events-none absolute -inset-4 rounded-full transition-opacity duration-300",
                      isFocused ? "opacity-100" : "opacity-0"
                    )}
                  />

                  {/* Die-Cut Sticker Rim + Pure Oversized Vector SVG Logo */}
                  <Icon
                    size={Math.round(size * 0.86)}
                    style={{
                      color: logo.color,
                      /* Double drop-shadow creates a crisp die-cut vinyl sticker contour rim + 3D float shadow */
                      filter: isFocused
                        ? `drop-shadow(0 0 2.5px rgba(242, 245, 240, 0.88)) drop-shadow(0 18px 28px rgba(0, 0, 0, 0.54)) saturate(1.18)`
                        : `drop-shadow(0 0 2px rgba(242, 245, 240, 0.58)) drop-shadow(0 14px 22px rgba(0, 0, 0, 0.44)) saturate(0.88)`,
                      transform: isFocused ? "scale(1.09)" : "scale(1)",
                      opacity: isFocused ? 1 : 0.9,
                      transition:
                        "transform 260ms cubic-bezier(0.16,1,0.3,1), opacity 220ms ease, filter 220ms ease",
                    }}
                    className="relative z-10 pointer-events-none"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
