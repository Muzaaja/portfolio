"use client";

import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiFigma,
  SiGit,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  EXPERIENCE_ITEMS,
  EXPERIENCE_STICKERS,
  type ExperienceStickerSpec,
  type TechStickerId,
} from "@/data/experience";
import { cn } from "@/lib/cn";
import { useMotion } from "@/context/MotionContext";

const STICKER_ICON_MAP: Record<TechStickerId, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  python: SiPython,
  laravel: SiLaravel,
  mysql: SiMysql,
  php: SiPhp,
  tailwind: SiTailwindcss,
  figma: SiFigma,
  git: SiGit,
  docker: SiDocker,
  nodejs: SiNodedotjs,
};

interface DraggableStickerProps {
  spec: ExperienceStickerSpec;
  index: number;
  filterId: string;
  constraintsRef: RefObject<HTMLElement | null>;
  zIndex: number;
  onBringToFront: (id: TechStickerId) => void;
  reducedMotion: boolean;
  desktopPositioned?: boolean;
}

function DraggableSticker({
  spec,
  index,
  filterId,
  constraintsRef,
  zIndex,
  onBringToFront,
  reducedMotion,
  desktopPositioned = false,
}: DraggableStickerProps) {
  const Icon = STICKER_ICON_MAP[spec.id];
  const displaySize = desktopPositioned ? spec.size : Math.round(spec.size * 0.84);
  const [isDragging, setIsDragging] = useState(false);

  // Deterministic per-sticker zero-gravity drift parameters (slow, organic, always-on)
  const dirY = index % 2 === 0 ? -1 : 1;
  const dirX = index % 3 === 0 ? 1 : -1;
  const ampY = 10 + (index % 4) * 3.5; // 10px..20.5px vertical drift
  const ampX = 6 + ((index + 1) % 3) * 3.5; // 6px..13px horizontal drift
  const rotSwing = 3.5 + (index % 3) * 1.5; // ±3.5deg..6.5deg gentle weightless tilt
  const floatDuration = 5.6 + (index % 5) * 0.95; // 5.6s..9.4s varied orbital tempo
  const floatDelay = (index * 0.37) % 2.4;

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.12}
      dragMomentum={true}
      dragTransition={{
        bounceStiffness: 300,
        bounceDamping: 26,
        power: 0.18,
        timeConstant: 180,
      }}
      initial={{
        rotate: spec.rotate,
        opacity: reducedMotion ? 1 : 0,
        scale: reducedMotion ? 1 : 0.88,
      }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reducedMotion ? undefined : { scale: 1.1, cursor: "grab" }}
      whileDrag={{ scale: 1.16, cursor: "grabbing", zIndex: 50 }}
      onPointerDown={() => onBringToFront(spec.id)}
      onDragStart={() => {
        setIsDragging(true);
        onBringToFront(spec.id);
      }}
      onDragEnd={() => setIsDragging(false)}
      style={{
        zIndex,
        ...(desktopPositioned
          ? {
              top: `${spec.yPercent}%`,
              ...(spec.side === "left"
                ? { left: `${spec.xPercent}%` }
                : { right: `${spec.xPercent}%` }),
            }
          : {}),
      }}
      aria-label={spec.name}
      title={spec.name}
      className={cn(
        "pointer-events-auto touch-none select-none cursor-grab active:cursor-grabbing",
        desktopPositioned ? "absolute -translate-y-1/2 p-2" : "relative p-2"
      )}
    >
      {/* Inner wrapper runs continuous weightless zero-gravity drift without interfering with outer drag position */}
      <motion.div
        animate={
          reducedMotion || isDragging
            ? { x: 0, y: 0, rotate: 0 }
            : {
                y: [0, dirY * ampY, -dirY * (ampY * 0.65), dirY * (ampY * 0.4), 0],
                x: [0, dirX * ampX, -dirX * (ampX * 0.75), dirX * (ampX * 0.35), 0],
                rotate: [0, dirX * rotSwing, -dirX * (rotSwing * 0.8), 0],
              }
        }
        transition={
          reducedMotion || isDragging
            ? { duration: 0.25, ease: "easeOut" }
            : {
                duration: floatDuration,
                delay: floatDelay,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }
        }
        className="will-change-transform"
      >
        <Icon
          size={displaySize}
          color={spec.color}
          aria-hidden="true"
          style={{ filter: `url(#${filterId})` }}
          className="block overflow-visible drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Unified "Experience" Section (Centered Minimalist Timeline + Draggable Die-Cut Tech Stickers)
 *
 * - Zero clutter: no micro-instructions, no physics control buttons, no watermarks, no verbose descriptions.
 * - Center z-10: 4-item numbered timeline with active focus-dimming synced to hover and viewport scroll center.
 * - Sides z-20: 12 draggable die-cut vinyl brand stickers (Framer Motion drag-only, zero gravity, stays where dropped).
 */
export function ExperienceSection() {
  const { isMotionEnabled } = useMotion();
  const uid = useId().replace(/:/g, "");
  const vinylFilterId = `exp-vinyl-${uid}`;

  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Dynamic z-index stacking for dragged stickers
  const topZRef = useRef<number>(21);
  const [stickerZ, setStickerZ] = useState<Record<string, number>>({});

  const bringStickerToFront = (id: TechStickerId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setStickerZ((prev) => ({ ...prev, [id]: nextZ }));
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    let rafId = 0;
    const updateActiveFromScroll = () => {
      rafId = 0;
      const viewportCenter = window.innerHeight * 0.5;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(elCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const highlightedIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const effectiveReducedMotion = reducedMotion || !isMotionEnabled;

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Experience and technical toolkit"
      className="relative flex min-h-[100svh] w-full scroll-mt-12 items-center justify-center overflow-hidden bg-transparent py-28 md:py-36"
    >
      {/* Shared SVG Die-Cut Vinyl Sticker Filter (crisp 2.4px contour + soft elevation shadow) */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id={vinylFilterId} x="-35%" y="-35%" width="170%" height="170%">
            <feMorphology
              in="SourceAlpha"
              result="DILATED"
              operator="dilate"
              radius="2.4"
            />
            <feFlood floodColor="#F2F5F0" floodOpacity="0.96" result="VINYL" />
            <feComposite in="VINYL" in2="DILATED" operator="in" result="OUTLINE" />
            <feMerge>
              <feMergeNode in="OUTLINE" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Mobile & Tablet (< 1280px) Integrated Ambient Floating Stickers inside the SAME Experience section */}
      <div
        aria-label="Draggable technology stickers"
        className="pointer-events-none absolute inset-0 z-10 xl:hidden"
      >
        {EXPERIENCE_STICKERS.map((spec, idx) => {
          const Icon = STICKER_ICON_MAP[spec.id];
          const mobileSize = Math.round(spec.size * 0.56);
          const edgeOffset = spec.xPercent > 10 ? 2 : 3.5;

          return (
            <motion.div
              key={`mob-ambient-${spec.id}`}
              drag
              dragConstraints={sectionRef}
              dragElastic={0.12}
              dragMomentum={true}
              dragTransition={{
                bounceStiffness: 300,
                bounceDamping: 26,
                power: 0.18,
                timeConstant: 180,
              }}
              initial={{ rotate: spec.rotate, opacity: 0.32 }}
              whileTap={{ scale: 1.2, opacity: 1, zIndex: 40 }}
              whileDrag={{ scale: 1.22, opacity: 1, zIndex: 40 }}
              onPointerDown={() => bringStickerToFront(spec.id)}
              style={{
                top: `${Math.min(92, Math.max(8, spec.yPercent))}%`,
                ...(spec.side === "left"
                  ? { left: `${edgeOffset}%` }
                  : { right: `${edgeOffset}%` }),
                zIndex: stickerZ[spec.id] ?? 10,
              }}
              aria-label={spec.name}
              className="pointer-events-auto absolute -translate-y-1/2 touch-none p-1.5 select-none"
            >
              <motion.div
                animate={
                  effectiveReducedMotion
                    ? undefined
                    : {
                        y: [0, idx % 2 === 0 ? -7 : 7, 0],
                        rotate: [0, idx % 2 === 0 ? 4 : -4, 0],
                      }
                }
                transition={{
                  duration: 6 + (idx % 4) * 1.1,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
              >
                <Icon
                  size={mobileSize}
                  color={spec.color}
                  aria-hidden="true"
                  style={{ filter: `url(#${vinylFilterId})` }}
                  className="block overflow-visible"
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Desktop Open-Canvas Draggable Stickers Layer (z-30, >= 1280px, above SandIndentCanvas) */}
      <div
        aria-label="Draggable technology stickers"
        className="pointer-events-none absolute inset-0 z-30 hidden xl:block"
      >
        {EXPERIENCE_STICKERS.map((spec, idx) => (
          <DraggableSticker
            key={spec.id}
            spec={spec}
            index={idx}
            filterId={vinylFilterId}
            constraintsRef={sectionRef}
            zIndex={stickerZ[spec.id] ?? 30}
            onBringToFront={bringStickerToFront}
            reducedMotion={effectiveReducedMotion}
            desktopPositioned
          />
        ))}
      </div>

      {/* Centered Minimalist Numbered Timeline (z-20, above SandBrushOverlay) */}
      <div className="relative z-20 mx-auto w-full max-w-[680px] px-6">
        <ol className="relative flex flex-col gap-12">
          {/* Continuous 1px vertical connector line spanning node 1 -> node 4 */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-5 left-5 w-px -translate-x-1/2 bg-[#F2F5F0]/12"
          />

          {EXPERIENCE_ITEMS.map((item, idx) => {
            const isActive = highlightedIndex === idx;

            return (
              <li
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                tabIndex={0}
                className={cn(
                  "group relative flex items-start gap-5 rounded-xl outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-[#A7D796]/60 sm:gap-7",
                  isActive ? "opacity-100" : "opacity-45 hover:opacity-100"
                )}
              >
                {/* Number Node (40x40) */}
                <div
                  className={cn(
                    "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm transition-all duration-300",
                    isActive
                      ? "bg-[#F2F5F0] font-bold text-[#111C16] shadow-[0_0_24px_rgba(242,245,240,0.45)]"
                      : "border border-[#F2F5F0]/12 bg-[#16231C] font-medium text-[#F2F5F0]/40"
                  )}
                >
                  {item.number}
                </div>

                {/* Frameless Editorial Content */}
                <div className="min-w-0 flex-1 pt-0.5">
                  {/* Top Header Row: Org Monogram/Logo + Org Name | Period Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F2F5F0]/10 bg-[#1A2A21] font-mono text-[11px] font-bold tracking-tight text-[#A7D796]"
                      >
                        {item.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.logo}
                            alt=""
                            className="h-5 w-5 object-contain"
                          />
                        ) : (
                          item.monogram
                        )}
                      </span>
                      <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#F2F5F0]">
                        {item.organization}
                      </span>
                    </div>

                    <span className="rounded-full border border-[#F2F5F0]/12 bg-[#16231C]/70 px-3 py-1 font-mono text-xs text-[#F2F5F0]/65">
                      {item.period}
                    </span>
                  </div>

                  {/* Role Title */}
                  <h3 className="mt-2 font-display text-xl leading-snug font-bold tracking-[-0.02em] text-[#F2F5F0] md:text-[22px]">
                    {item.role}
                  </h3>

                  {/* Bottom Meta Row: Sub-Info • Category Pill */}
                  <div className="mt-2 flex flex-wrap items-center gap-2.5 text-sm">
                    <span className="text-[#F2F5F0]/55">{item.subInfo}</span>
                    <span aria-hidden="true" className="text-[#F2F5F0]/30">
                      •
                    </span>
                    <span className="rounded-md border border-[#F2F5F0]/14 bg-[#16231C]/80 px-2.5 py-0.5 text-xs font-medium text-[#F2F5F0]/80">
                      {item.category}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceSection;
