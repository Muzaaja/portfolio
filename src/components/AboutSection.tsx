"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { ExternalLink, Mail } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_DATA, type AboutSocialLink, type AboutSocialPlatform } from "@/data/about";
import { MOTION_TRANSITION } from "@/lib/motion";
import { useMotion } from "@/context/MotionContext";

gsap.registerPlugin(ScrollTrigger);

export interface AboutSectionProps {
  onOpenCv?: () => void;
}

function SocialGlyph({ platform }: { platform: AboutSocialPlatform }) {
  switch (platform) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "email":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

function SocialCircleRow({ links }: { links: AboutSocialLink[] }) {
  return (
    <div className="flex items-center gap-2.5">
      {links.map((social) => {
        const isMail = social.href.startsWith("mailto:");
        return (
          <a
            key={social.id}
            href={social.href}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            aria-label={social.label}
            title={social.label}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F2F5F0]/12 bg-[#192920] text-[#F2F5F0]/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A7D796] hover:bg-[#A7D796] hover:text-[#111C16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A7D796]"
          >
            <SocialGlyph platform={social.id} />
          </a>
        );
      })}
    </div>
  );
}

function FramelessCvLink({
  href,
  label,
  onOpenCv,
}: {
  href: string;
  label: string;
  onOpenCv?: () => void;
}) {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setIsPressed(true);
    window.setTimeout(() => setIsPressed(false), 900);
    if (!onOpenCv) return;
    // Allow Cmd/Ctrl/Middle-click to open raw CV page in a new tab naturally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onOpenCv();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="group relative inline-flex cursor-pointer items-center gap-2.5 pb-1.5 text-base font-semibold tracking-[0.015em] text-[#F2F5F0]/92 transition-colors duration-300 hover:text-[#F2F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796] md:text-[17px]"
    >
      <span>{label}</span>
      <ExternalLink
        aria-hidden="true"
        className="h-[17px] w-[17px] text-[#A7D796] transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      {/* Clean frameless underline: hidden at rest, glows into view on hover, focus, or click */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left rounded-full bg-[#A7D796] shadow-[0_0_12px_rgba(167,215,150,0.85)] transition-all duration-300 ease-out ${
          isPressed
            ? "scale-x-100 opacity-100 shadow-[0_0_16px_rgba(167,215,150,1)]"
            : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100 group-focus-visible:scale-x-100 group-focus-visible:opacity-100 group-active:scale-x-100 group-active:opacity-100"
        }`}
      />
    </a>
  );
}

/**
 * 2-Stage Scroll-Driven Morphing Editorial "About Me" Section
 *
 * - State 1 (0.00 -> 0.35): 3-Column Editorial View (Left: Greeting + Name + Frameless View CV | Center: Cut-out Portrait | Right: Concise Bio + Socials)
 * - State 2 (0.35 -> 0.85): Character glides left & morphs pose while Detailed About Panel reveals on the right
 */
export function AboutSection({ onOpenCv }: AboutSectionProps) {
  const { isMotionEnabled } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const leftIntroRef = useRef<HTMLDivElement>(null);
  const rightIntroRef = useRef<HTMLDivElement>(null);
  const portraitStageRef = useRef<HTMLDivElement>(null);
  const portraitIntroRef = useRef<HTMLImageElement>(null);
  const portraitDetailRef = useRef<HTMLImageElement>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);

  const [detailSrc, setDetailSrc] = useState<string>(ABOUT_DATA.portraits.detail);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Catch pre-hydration 404 if optional second pose PNG is not yet placed in public/images/
  useEffect(() => {
    const imgEl = portraitDetailRef.current;
    if (
      imgEl &&
      imgEl.complete &&
      imgEl.naturalWidth === 0 &&
      detailSrc !== ABOUT_DATA.portraits.intro
    ) {
      setDetailSrc(ABOUT_DATA.portraits.intro);
    }
  }, [detailSrc]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions as {
            isDesktop: boolean;
            reduceMotion: boolean;
          };

          if (!isDesktop || reduceMotion || !isMotionEnabled) {
            return;
          }

          const detailStaggerItems = detailPanelRef.current
            ? Array.from(
                detailPanelRef.current.querySelectorAll<HTMLElement>("[data-detail-item]")
              )
            : [];

          // Initial State 1 lock
          gsap.set([leftIntroRef.current, rightIntroRef.current], {
            autoAlpha: 1,
            y: 0,
          });
          gsap.set([portraitStageRef.current, spotlightRef.current], {
            x: 0,
            scale: 1,
          });
          gsap.set(portraitIntroRef.current, {
            opacity: 1,
            scale: 1,
            y: 0,
          });
          gsap.set(portraitDetailRef.current, {
            opacity: 0,
            scale: 1.03,
            y: 12,
          });
          gsap.set(detailPanelRef.current, {
            autoAlpha: 0,
          });
          gsap.set(detailStaggerItems, {
            autoAlpha: 0,
            y: 36,
          });

          // Calculate responsive left shift so character lands cleanly in left column of max-w-7xl
          const getPortraitShiftX = () => -Math.min(window.innerWidth * 0.255, 360);

          // Master 2-Stage Scroll-Driven Timeline (normalized 0.00 -> 1.00 across pinned stage)
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionEl,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          });

          // Hold pure State 1 briefly (0.00 -> 0.12), then:
          // 1) State 1 Exit (0.12 -> 0.42)
          tl.to(
            leftIntroRef.current,
            {
              autoAlpha: 0,
              y: -36,
              ease: "power2.inOut",
              duration: 0.3,
            },
            0.12
          ).to(
            rightIntroRef.current,
            {
              autoAlpha: 0,
              y: -24,
              ease: "power2.inOut",
              duration: 0.28,
            },
            0.14
          );

          // 2) Character Shift to Left + Pose Morph + Ambient Spotlight Shift (0.22 -> 0.65)
          // Keep scale: 1 so portrait height stays 100% identical between State 1 and State 2
          tl.to(
            portraitStageRef.current,
            {
              x: () => getPortraitShiftX(),
              scale: 1,
              ease: "power2.inOut",
              duration: 0.43,
            },
            0.22
          )
            .to(
              spotlightRef.current,
              {
                x: () => getPortraitShiftX(),
                ease: "power2.inOut",
                duration: 0.43,
              },
              0.22
            )
            // Keep height locked (scale: 1, y: 0) during pose crossfade so head level never drops
            .to(
              portraitDetailRef.current,
              {
                opacity: 1,
                scale: 1,
                y: 0,
                ease: "power2.out",
                duration: 0.24,
              },
              0.35
            )
            .to(
              portraitIntroRef.current,
              {
                opacity: 0,
                scale: 1,
                y: 0,
                ease: "power2.in",
                duration: 0.22,
              },
              0.39
            );

          // 3) State 2 Detailed About Panel Staggered Reveal on Right (0.48 -> 0.85) + Hold (0.85 -> 1.00)
          tl.set(detailPanelRef.current, { autoAlpha: 1 }, 0.47).to(
            detailStaggerItems,
            {
              autoAlpha: 1,
              y: 0,
              ease: "power2.out",
              duration: 0.25,
              stagger: 0.045,
            },
            0.48
          );
          // Invisible anchor tween to keep normalized timeline length = 1.00 (0.85 -> 1.00 reading hold)
          tl.to({}, { duration: 0.15 }, 0.85);
        }
      );

      ScrollTrigger.refresh();
    }, sectionEl);

    return () => ctx.revert();
  }, [isMotionEnabled]);

  const showStaticReducedDesktop = reducedMotion || !isMotionEnabled;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Muhammad Zaidan Rahman"
      className={
        showStaticReducedDesktop
          ? "relative w-full scroll-mt-16 bg-transparent py-20"
          : "relative w-full scroll-mt-12 bg-transparent lg:h-[225vh]"
      }
    >
      {/* =====================================================================
          DESKTOP STICKY 2-STAGE MORPHING STAGE (>= 1024px)
      ===================================================================== */}
      {!showStaticReducedDesktop ? (
        <div className="relative hidden w-full overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-end">
          {/* Ambient Nocturnal Backdrop Spotlight (z-0, follows portrait shift — reaches 0% opacity well before top edge) */}
          <div
            ref={spotlightRef}
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 46% 42% at 50% 58%, rgba(36, 68, 51, 0.5) 0%, rgba(36, 68, 51, 0.16) 52%, rgba(17, 28, 22, 0) 100%)",
            }}
            className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          />

          {/* Top pure #111C16 safety feather above spotlight (z-[1]) to guarantee zero seam against Hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-[#111C16] to-transparent"
          />

          {/* Center-to-Left Cut-out Portrait Stage (z-10, anchored flush to bottom with transparent alpha fade mask) */}
          <div
            ref={portraitStageRef}
            style={{
              maskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
              WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center will-change-transform"
          >
            <div className="relative flex items-end justify-center">
              {/* Pose 1: Intro Camera Cut-out Portrait (height tuned so top of head aligns with top of "Hi, I'm") */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={portraitIntroRef}
                src={ABOUT_DATA.portraits.intro}
                alt={ABOUT_DATA.portraits.introAlt}
                loading="eager"
                decoding="async"
                className="pointer-events-none h-[84vh] w-auto max-w-none object-contain object-bottom select-none will-change-transform xl:h-[94vh]"
              />

              {/* Pose 2: Detail Cut-out Portrait (with seamless fallback to intro PNG if file 2 is not added yet) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={portraitDetailRef}
                src={detailSrc}
                alt={ABOUT_DATA.portraits.detailAlt}
                loading="eager"
                decoding="async"
                onError={() => {
                  if (detailSrc !== ABOUT_DATA.portraits.intro) {
                    setDetailSrc(ABOUT_DATA.portraits.intro);
                  }
                }}
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom select-none will-change-transform"
              />
            </div>
          </div>

          {/* Editorial Content Overlay Container (z-20) — top-aligned at 21vh to match portrait head top */}
          <div className="relative z-20 mx-auto flex h-full w-full max-w-7xl items-start px-8 pt-[21vh] xl:px-14">
            {/* ---------------------------------------------------------------
                STATE 1: LEFT EDITORIAL COLUMN ("Hi, I'm" + Name + View CV)
            --------------------------------------------------------------- */}
            <div
              ref={leftIntroRef}
              className="flex w-[34%] max-w-[400px] flex-col items-start text-left will-change-transform"
            >
              <h2 className="flex flex-col font-display text-[clamp(2.65rem,4.1vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
                <span className="text-[#A7D796]">{ABOUT_DATA.greeting}</span>
                {ABOUT_DATA.nameLines.map((line) => (
                  <span key={line} className="text-[#F2F5F0]">
                    {line}
                  </span>
                ))}
              </h2>

              <div className="mt-7">
                <FramelessCvLink
                  href={ABOUT_DATA.cv.href}
                  label={ABOUT_DATA.cv.label}
                  onOpenCv={onOpenCv}
                />
              </div>
            </div>

            {/* ---------------------------------------------------------------
                STATE 1: RIGHT MINIMALIST BIO & SOCIALS COLUMN
            --------------------------------------------------------------- */}
            <div
              ref={rightIntroRef}
              className="ml-auto flex w-[27%] max-w-[280px] flex-col items-start pt-4 text-left will-change-transform"
            >
              <h3 className="mb-3 text-sm font-semibold tracking-wide text-[#F2F5F0]">
                {ABOUT_DATA.intro.heading}
              </h3>

              <p className="max-w-[280px] text-[15px] leading-[1.7] text-pretty hyphens-none text-[#F2F5F0]/72">
                {ABOUT_DATA.intro.shortBio}
              </p>

              <div className="mt-7">
                <p className="mb-3 text-xs font-medium text-[#F2F5F0]/55">
                  {ABOUT_DATA.intro.socialLabel}
                </p>
                <SocialCircleRow links={ABOUT_DATA.socials} />
              </div>
            </div>

            {/* ---------------------------------------------------------------
                STATE 2: CONCISE DETAILED ABOUT PANEL (Vertically centered, scaled up for editorial balance)
            --------------------------------------------------------------- */}
            <div
              ref={detailPanelRef}
              style={{ opacity: 0, visibility: "hidden" }}
              className="pointer-events-auto absolute inset-y-0 right-8 flex w-[51%] max-w-[610px] flex-col justify-center pt-8 xl:right-14 xl:w-[52%]"
            >
              <div data-detail-item className="will-change-transform">
                <p className="text-xs font-semibold tracking-[0.24em] text-[#A7D796] uppercase xl:text-[13px]">
                  {ABOUT_DATA.detail.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-[clamp(2.2rem,3.3vw,3.2rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#F2F5F0]">
                  {ABOUT_DATA.detail.headline}
                </h3>
              </div>

              <div
                data-detail-item
                className="mt-5 flex flex-col gap-3 text-base leading-[1.75] text-pretty text-[#F2F5F0]/78 will-change-transform xl:text-[17px]"
              >
                {ABOUT_DATA.detail.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Frameless Essential Info Strip */}
              <div
                data-detail-item
                className="mt-8 grid grid-cols-3 gap-x-8 gap-y-4 border-t border-[#F2F5F0]/10 pt-6 will-change-transform"
              >
                {ABOUT_DATA.detail.infoGrid.map((item) => (
                  <div key={item.label}>
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#A7D796]/85 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[15px] leading-snug font-medium text-[#F2F5F0]/94 xl:text-base">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* State 2 Footer Bar: Frameless View CV + Compact Social Icons */}
              <div
                data-detail-item
                className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#F2F5F0]/10 pt-6 will-change-transform"
              >
                <FramelessCvLink
                  href={ABOUT_DATA.cv.href}
                  label={ABOUT_DATA.cv.label}
                  onOpenCv={onOpenCv}
                />
                <SocialCircleRow links={ABOUT_DATA.socials} />
              </div>
            </div>
          </div>

          {/* Bottom Seamless Fade Mask removed in favor of portrait alpha-mask so interactive sand lines pass seamlessly */}
        </div>
      ) : null}

      {/* =====================================================================
          MOBILE / TABLET (< 1024px) & REDUCED-MOTION EDITORIAL FLOW
      ===================================================================== */}
      <div
        className={
          showStaticReducedDesktop
            ? "relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-14"
            : "relative mx-auto max-w-3xl px-5 pt-12 pb-16 sm:px-8 lg:hidden"
        }
      >
        {/* Ambient glow behind mobile/static layout (constrained so top edge stays pure #111C16) */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 70% 34% at 50% 42%, rgba(36, 68, 51, 0.45) 0%, rgba(17, 28, 22, 0) 100%)",
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />

        <div
          className={
            showStaticReducedDesktop
              ? "relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
              : "relative z-10 flex flex-col gap-10"
          }
        >
          {/* 1) Intro Greeting + Name + Frameless View CV */}
          <div className={showStaticReducedDesktop ? "lg:col-span-5" : ""}>
            <h2 className="flex flex-col font-display text-[clamp(2.65rem,9vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
              <span className="text-[#A7D796]">{ABOUT_DATA.greeting}</span>
              {ABOUT_DATA.nameLines.map((line) => (
                <span key={line} className="text-[#F2F5F0]">
                  {line}
                </span>
              ))}
            </h2>
            <div className="mt-6">
              <FramelessCvLink
                href={ABOUT_DATA.cv.href}
                label={ABOUT_DATA.cv.label}
                onOpenCv={onOpenCv}
              />
            </div>

            {/* Portrait with pure alpha mask fade (ZERO dark rectangle box seam on mobile) */}
            <div
              style={{
                maskImage: "linear-gradient(to top, transparent 0%, black 22%, black 100%)",
                WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 22%, black 100%)",
              }}
              className="relative mt-6 flex justify-center overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ABOUT_DATA.portraits.intro}
                alt={ABOUT_DATA.portraits.introAlt}
                loading="lazy"
                decoding="async"
                className="pointer-events-none h-[46vh] max-h-[440px] w-auto object-contain object-bottom select-none sm:h-[52vh]"
              />
            </div>
          </div>

          {/* 2) Short Bio + Socials + Detailed Information Block */}
          <div
            className={
              showStaticReducedDesktop
                ? "flex flex-col gap-8 lg:col-span-7"
                : "flex flex-col gap-10"
            }
          >
            <div>
              <h3 className="mb-2.5 text-sm font-semibold tracking-wide text-[#F2F5F0]">
                {ABOUT_DATA.intro.heading}
              </h3>
              <p className="max-w-md text-[15px] leading-[1.7] text-pretty hyphens-none text-[#F2F5F0]/72">
                {ABOUT_DATA.intro.shortBio}
              </p>
              <div className="mt-6">
                <p className="mb-3 text-xs font-medium text-[#F2F5F0]/55">
                  {ABOUT_DATA.intro.socialLabel}
                </p>
                <SocialCircleRow links={ABOUT_DATA.socials} />
              </div>
            </div>

            <motion.div
              initial={showStaticReducedDesktop ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={MOTION_TRANSITION}
              className="border-t border-[#F2F5F0]/10 pt-8"
            >
              <p className="text-xs font-semibold tracking-[0.22em] text-[#A7D796] uppercase">
                {ABOUT_DATA.detail.eyebrow}
              </p>
              <h3 className="mt-2.5 font-display text-2xl leading-[1.15] font-extrabold tracking-[-0.02em] text-[#F2F5F0] sm:text-3xl">
                {ABOUT_DATA.detail.headline}
              </h3>

              <div className="mt-4 flex flex-col gap-3.5 text-[15px] leading-[1.72] text-pretty text-[#F2F5F0]/76">
                {ABOUT_DATA.detail.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Cleanly partitioned frameless key-value metadata rows on mobile */}
              <div className="mt-7 grid grid-cols-1 divide-y divide-[#F2F5F0]/10 border-y border-[#F2F5F0]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:border-b-0 sm:pt-5">
                {ABOUT_DATA.detail.infoGrid.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 sm:flex-col sm:justify-start sm:gap-1.5 sm:px-5 sm:py-0 sm:first:pl-0 sm:last:pr-0"
                  >
                    <p className="shrink-0 font-mono text-[10px] font-medium tracking-[0.14em] text-[#A7D796]/85 uppercase">
                      {item.label}
                    </p>
                    <p className="text-right text-sm leading-snug font-medium text-[#F2F5F0]/92 sm:text-left">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <FramelessCvLink
                  href={ABOUT_DATA.cv.href}
                  label={ABOUT_DATA.cv.label}
                  onOpenCv={onOpenCv}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
