"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { POLAROIDS } from "@/data/portfolio";
import { isFinePointer, isReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function PolaroidGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  // Desktop scroll-scrubbed subtle radial scatter / zoom parallax (clean grid fallback on mobile & reduced-motion)
  useEffect(() => {
    if (isReducedMotion() || !isFinePointer() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".polaroid-card");
      cards.forEach((card, i) => {
        const xDir = i % 3 === 0 ? -18 : i % 3 === 2 ? 18 : 0;
        const yDir = i < 3 ? -12 : 14;
        gsap.fromTo(
          card,
          { x: xDir, y: yDir + 24, scale: 0.94 },
          {
            x: 0,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "center 45%",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-topo-pattern relative overflow-hidden bg-[#14211A] px-5 py-16 sm:px-8 lg:px-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10">
        <div className="text-center">
          <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#A7D796] uppercase">
            04 // POLAROID MOMENT GALLERY
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#F2F5F0] sm:text-4xl">
            Atmospheric Nature Frames
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {POLAROIDS.map((item) => (
            <figure
              key={item.id}
              style={{ transform: `rotate(${item.rotation * 0.35}deg)` }}
              className="polaroid-card group flex flex-col gap-3 rounded-2xl border border-[#2E463B] bg-[#1B2C24] p-3.5 pb-4 shadow-[0_16px_32px_rgba(0,0,0,0.32)] transition-all duration-300 hover:z-10 hover:scale-[1.03] hover:rotate-0 hover:border-[#A7D796]/70"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-0.5">
                <span className="font-display text-sm font-bold text-[#F2F5F0]">
                  {item.caption}
                </span>
                <span className="font-mono text-[10px] text-[#A5B8AE]">
                  {item.location}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
