"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion } from "@/context/MotionContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * Interactive 4-Layer 4K Coastal Sunrise Parallax Hero Portal
 *
 * Layer Stack:
 * - z-0    : layer-1-bg-sunrise-ocean.jpg (4K sky, horizon sunrise, ocean waves & dark sandy shore)
 * - z-10   : Hero Typography ("WELCOME TO MY" + "PORTFOLIO") revealed smoothly on downward scroll
 * - z-20   : layer-2-mid-subject-ledge.png (4K subject seated on rocky grassy bottom cliff ledge — held in view until deep scroll)
 * - z-30   : layer-3-fg-left-cliff.png & layer-4-fg-right-cliff.png (4K left & right framing cliffs parting open on scroll)
 * - z-40   : Top navbar legibility gradient & multi-stop bottom seamless Matte Evergreen (#111C16) feather
 * - z-[45] : Deep-scroll atmospheric Matte Evergreen (#111C16) dissolve veil for 100% invisible transition into About
 */
export function HeroSection() {
  const { isMotionEnabled } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Outer wrappers controlled exclusively by GSAP ScrollTrigger
  const layer1ScrollRef = useRef<HTMLDivElement>(null);
  const typoScrollRef = useRef<HTMLDivElement>(null);
  const layer2ScrollRef = useRef<HTMLDivElement>(null);
  const layer3LeftScrollRef = useRef<HTMLDivElement>(null);
  const layer4RightScrollRef = useRef<HTMLDivElement>(null);
  const bottomFeatherRef = useRef<HTMLDivElement>(null);

  // Inner wrappers controlled exclusively by GSAP quickTo mouse-move depth (desktop pointer: fine only)
  const layer1MouseRef = useRef<HTMLDivElement>(null);
  const typoMouseRef = useRef<HTMLDivElement>(null);
  const layer2MouseRef = useRef<HTMLDivElement>(null);
  const layer3LeftMouseRef = useRef<HTMLDivElement>(null);
  const layer4RightMouseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
          isFinePointer: "(pointer: fine)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMobile, isFinePointer, reduceMotion } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
            isFinePointer: boolean;
            reduceMotion: boolean;
          };

          // Static accessible composition ONLY for OS prefers-reduced-motion;
          // when user clicks "Disable effect", scroll transition stays smooth while mouse cursor parallax turns OFF!
          if (reduceMotion) {
            gsap.set(
              [
                layer1ScrollRef.current,
                layer2ScrollRef.current,
                layer3LeftScrollRef.current,
                layer4RightScrollRef.current,
                layer1MouseRef.current,
                typoMouseRef.current,
                layer2MouseRef.current,
                layer3LeftMouseRef.current,
                layer4RightMouseRef.current,
              ],
              { clearProps: "transform,opacity" }
            );
            gsap.set(typoScrollRef.current, { opacity: 1, yPercent: 0, scale: 1 });
            gsap.set(bottomFeatherRef.current, { opacity: 1 });
            return;
          }

          const splitX = isMobile ? 15 : 30;

          // Initial state at scroll = 0:
          // - All 4 photo layers sit at 100% natural framing (bottom mossy rocks & top canopy 100% intact)
          // - Headline hidden until user scrolls down
          // - Bottom edge feather starts transparent (opacity: 0) so initial bottom rocks are completely uncovered
          gsap.set(
            [
              layer1ScrollRef.current,
              layer2ScrollRef.current,
              layer3LeftScrollRef.current,
              layer4RightScrollRef.current,
            ],
            { xPercent: 0, yPercent: 0, scale: 1, opacity: 1 }
          );
          gsap.set(typoScrollRef.current, {
            opacity: 0,
            yPercent: 40,
            scale: 0.94,
          });
          gsap.set(bottomFeatherRef.current, { opacity: 0 });

          // A. Continuous Scroll-Driven Parallax across the pinned stage (top top -> bottom bottom)
          // No full-screen blackout! The seated person & coastal environment stay alive and vivid,
          // then naturally scroll upward into AboutSection connected seamlessly by the bottom edge feather.
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionEl,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.95,
            },
          });

          // 1) Background Ocean & Sunrise: slow cinematic depth drift (stays 100% visible)
          tl.fromTo(
            layer1ScrollRef.current,
            { yPercent: 0, scale: 1 },
            { yPercent: 4, scale: 1.09, ease: "none", duration: 1 },
            0
          );

          // 2) Hero Typography ("WELCOME TO MY PORTFOLIO"):
          // Hidden at scroll=0 -> rises smoothly into the sky (0.04 -> 0.42) -> stays readable while scrolling up
          tl.fromTo(
            typoScrollRef.current,
            { opacity: 0, yPercent: 40, scale: 0.94 },
            { opacity: 1, yPercent: 0, scale: 1, ease: "power2.out", duration: 0.38 },
            0.04
          ).to(
            typoScrollRef.current,
            { yPercent: -6, ease: "none", duration: 0.58 },
            0.42
          );

          // 3) Midground Seated Person & Bottom Grassy Rocks:
          // Stays 100% intact & visible (never fades to black) so it flows continuously into AboutSection
          tl.fromTo(
            layer2ScrollRef.current,
            { yPercent: 0, scale: 1 },
            { yPercent: 2, scale: 1.06, ease: "none", duration: 1 },
            0
          );

          // 4) Foreground Left Cliff: parts open smoothly to reveal the coastline & person
          tl.fromTo(
            layer3LeftScrollRef.current,
            { xPercent: 0, yPercent: 0, scale: 1 },
            { xPercent: -splitX, yPercent: 2, scale: 1.12, ease: "power1.out", duration: 1 },
            0
          );

          // 5) Foreground Right Cliff: parts open smoothly to the right
          tl.fromTo(
            layer4RightScrollRef.current,
            { xPercent: 0, yPercent: 0, scale: 1 },
            { xPercent: splitX, yPercent: 2, scale: 1.12, ease: "power1.out", duration: 1 },
            0
          );

          // 6) Bottom-Rim Seamless Feather (ONLY at the bottom edge, never covering the person or sky):
          // Reaches full #111C16 bottom lock by 0.80 so Hero's rocky bottom rim merges invisibly into AboutSection
          tl.fromTo(
            bottomFeatherRef.current,
            { opacity: 0 },
            { opacity: 1, ease: "power2.inOut", duration: 0.45 },
            0.35
          );

          // B. Interactive Mouse-Move Depth (Desktop fine-pointer & >= 768px & Effects ON only)
          // Calibrated precisely within md:scale-[1.03] (~22px X / ~14px Y bleed) so zero edge ever leaks
          if (!isMobile && isFinePointer && isMotionEnabled) {
            const qOpts = { duration: 0.85, ease: "power3.out" };

            const bgX = gsap.quickTo(layer1MouseRef.current, "x", qOpts);
            const bgY = gsap.quickTo(layer1MouseRef.current, "y", qOpts);

            const tyX = gsap.quickTo(typoMouseRef.current, "x", qOpts);
            const tyY = gsap.quickTo(typoMouseRef.current, "y", qOpts);

            const midX = gsap.quickTo(layer2MouseRef.current, "x", qOpts);
            const midY = gsap.quickTo(layer2MouseRef.current, "y", qOpts);

            const fgLX = gsap.quickTo(layer3LeftMouseRef.current, "x", qOpts);
            const fgLY = gsap.quickTo(layer3LeftMouseRef.current, "y", qOpts);

            const fgRX = gsap.quickTo(layer4RightMouseRef.current, "x", qOpts);
            const fgRY = gsap.quickTo(layer4RightMouseRef.current, "y", qOpts);

            const handleMouseMove = (e: MouseEvent) => {
              const nx = (e.clientX / window.innerWidth - 0.5) * 2;
              const ny = (e.clientY / window.innerHeight - 0.5) * 2;

              bgX(-nx * 5);
              bgY(-ny * 3);

              tyX(-nx * 11);
              tyY(-ny * 6);

              midX(-nx * 10);
              midY(-ny * 6);

              fgLX(-nx * 18);
              fgLY(-ny * 9);

              fgRX(-nx * 18);
              fgRY(-ny * 9);
            };

            window.addEventListener("mousemove", handleMouseMove, { passive: true });
            return () => {
              window.removeEventListener("mousemove", handleMouseMove);
            };
          }
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, [isMotionEnabled]);

  // Minimal scale (scale-100 on mobile, md:scale-[1.03] on desktop for mouse parallax safety)
  const sharedImgClass =
    "pointer-events-none absolute inset-0 h-full w-full scale-100 object-cover object-[50%_62%] select-none will-change-transform md:scale-[1.03] md:object-[50%_62%]";

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Welcome to my portfolio"
      className="relative h-[165vh] w-full bg-[#111C16] md:h-[180vh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-[#111C16]">
        {/* Mobile wide-angle frame (62svh) prevents extreme portrait cropping while desktop remains full 100svh */}
        <div className="relative h-[62svh] w-full overflow-hidden sm:h-[74svh] md:h-full">
          {/* LAYER 1 (z-0): 4K Background Sunrise, Ocean Waves & Dark Sandy Shore */}
          <div
            ref={layer1ScrollRef}
            className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          >
            <div
              ref={layer1MouseRef}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/images/hero/layer-1-bg-sunrise-ocean.jpg"
                alt="Coastal sunrise over ocean waves framed by natural sea cliffs"
                fill
                priority
                unoptimized
                loading="eager"
                sizes="100vw"
                className={sharedImgClass}
              />
            </div>
          </div>

          {/* HERO TYPOGRAPHY LAYER (z-10): Emerges smoothly on downward scroll in the upper twilight sky */}
          <div
            ref={typoScrollRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 top-[20%] z-10 flex justify-center px-5 will-change-transform sm:top-[22%] md:top-[23%]"
          >
            <div
              ref={typoMouseRef}
              className="flex flex-col items-center text-center select-none will-change-transform"
            >
              <h1 className="flex flex-col items-center">
                <span className="font-sans text-[11px] font-semibold tracking-[0.32em] text-[#F2F5F0]/90 uppercase drop-shadow-[0_4px_16px_rgba(17,28,22,0.65)] sm:text-[14px] md:text-[16px] md:tracking-[0.35em]">
                  WELCOME TO MY
                </span>
                <span className="mt-1 font-display text-[clamp(2.4rem,10.5vw,8.2rem)] leading-[0.95] font-extrabold tracking-[-0.02em] text-[#F2F5F0] drop-shadow-[0_12px_32px_rgba(17,28,22,0.6)] sm:mt-1.5">
                  PORTFOLIO
                </span>
              </h1>
            </div>
          </div>

          {/* LAYER 2 (z-20): 4K Midground Seated Subject & Rocky Grassy Bottom Cliff Ledge */}
          <div
            ref={layer2ScrollRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 will-change-transform"
          >
            <div
              ref={layer2MouseRef}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/images/hero/layer-2-mid-subject-ledge.png"
                alt=""
                fill
                priority
                unoptimized
                loading="eager"
                sizes="100vw"
                className={sharedImgClass}
              />
            </div>
          </div>

          {/* LAYER 3 (z-30): 4K Foreground Left Cliff & Overhanging Canopy (Splits Left on Scroll) */}
          <div
            ref={layer3LeftScrollRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 origin-center will-change-transform"
          >
            <div
              ref={layer3LeftMouseRef}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/images/hero/layer-3-fg-left-cliff.png"
                alt=""
                fill
                priority
                unoptimized
                loading="eager"
                sizes="100vw"
                className={sharedImgClass}
              />
            </div>
          </div>

          {/* LAYER 4 (z-30): 4K Foreground Right Cliff & Pandan Trees (Splits Right on Scroll) */}
          <div
            ref={layer4RightScrollRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 origin-center will-change-transform"
          >
            <div
              ref={layer4RightMouseRef}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/images/hero/layer-4-fg-right-cliff.png"
                alt=""
                fill
                priority
                unoptimized
                loading="eager"
                sizes="100vw"
                className={sharedImgClass}
              />
            </div>
          </div>

          {/* Mobile-only top & bottom soft feather so the 62svh wide-angle stage melts invisibly into #111C16 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-px z-40 h-20 bg-gradient-to-b from-[#111C16] via-[#111C16]/55 to-transparent md:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px z-40 h-20 bg-gradient-to-t from-[#111C16] via-[#111C16]/55 to-transparent md:hidden"
          />

          {/* Desktop subtle top whisper for navbar contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-40 hidden h-20 bg-gradient-to-b from-black/25 to-transparent md:block"
          />

          {/* Scroll-only bottom-edge feather (opacity 0 at top -> feathers rim smoothly before unpinning into About) */}
          <div
            ref={bottomFeatherRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              background:
                "linear-gradient(to top, #111C16 0%, #111C16 14%, rgba(17, 28, 22, 0.9) 30%, rgba(17, 28, 22, 0.62) 52%, rgba(17, 28, 22, 0.28) 76%, rgba(17, 28, 22, 0) 100%)",
            }}
            className="pointer-events-none absolute inset-x-0 -bottom-1 z-40 h-[28vh]"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
