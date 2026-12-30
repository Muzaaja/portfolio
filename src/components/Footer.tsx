"use client";

import { ChevronsUp, Mail, MapPin, Phone } from "lucide-react";
import { CoastalFooterRidge } from "@/components/CoastalFooterRidge";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

export interface FooterProps {
  /** Optional custom transparent coastal ridge image path */
  ridgeImageSrc?: string;
}

const FOOTER_CONTACT_ITEMS = [
  {
    id: "email",
    label: "muhm.zaidan.rahman@gmail.com",
    href: "mailto:muhm.zaidan.rahman@gmail.com",
    Icon: Mail,
  },
  {
    id: "phone",
    label: "+62 896 1732 3344",
    href: "tel:+6289617323344",
    Icon: Phone,
  },
  {
    id: "location",
    label: "Bandung, Indonesia",
    href: undefined,
    Icon: MapPin,
  },
] as const;

/**
 * Pure Black Nocturnal Coastal Silhouette Footer
 *
 * - Framed at top by CoastalFooterRidge (balanced left cliffs/branches + central ridge + right pandanus trees).
 * - Zero navbar links and zero social media links.
 * - Monumental "LET'S work" headline, 3 centered contact items, and bottom hairline bar.
 */
export function Footer({ ridgeImageSrc }: FooterProps) {
  const { scrollTo } = useSmoothScroll();

  const handleBackToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    scrollTo(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative z-20 -mt-6 w-full md:-mt-10">
      {/* Subtle Low-Profile Coastal Grass & Rock Silhouette (#111C16 -> #0A120E -> #000000) */}
      <CoastalFooterRidge ridgeImageSrc={ridgeImageSrc} />

      <footer className="relative overflow-hidden bg-black pt-14 pb-10 text-[#F2F5F0] md:pt-20">
        {/* Subtle ambient evergreen glow deep behind monumental headline */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 48% 42% at 50% 34%, rgba(167, 215, 150, 0.08) 0%, rgba(0, 0, 0, 0) 100%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
          {/* Monumental Headline: LET'S work */}
          <div className="flex flex-col items-center text-center">
            <h2 className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 leading-none select-none md:gap-x-6">
              <span className="font-display text-[clamp(3.25rem,8.5vw,7.5rem)] font-extrabold tracking-[-0.04em] text-[#F2F5F0] uppercase">
                LET&apos;S
              </span>
              <span
                style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
                className="bg-gradient-to-r from-[#A7D796] to-[#6BBF8E] bg-clip-text pr-2 text-[clamp(3.8rem,9.8vw,8.6rem)] font-normal italic tracking-[-0.01em] text-transparent drop-shadow-[0_0_28px_rgba(167,215,150,0.3)]"
              >
                work
              </span>
            </h2>

            {/* Three Centered Contact Items */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:mt-12 md:gap-x-12">
              {FOOTER_CONTACT_ITEMS.map(({ id, label, href, Icon }) => {
                const content = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F2F5F0]/18 text-[#A7D796] transition-colors duration-300 group-hover:border-[#A7D796]/60 group-hover:bg-[#A7D796]/10">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-[#F2F5F0]/82 transition-colors duration-300 group-hover:text-[#F2F5F0]">
                      {label}
                    </span>
                  </>
                );

                return href ? (
                  <a
                    key={id}
                    href={href}
                    className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={id} className="group inline-flex items-center gap-3">
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Hairline Bar */}
          <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#F2F5F0]/10 pt-7 text-xs text-[#F2F5F0]/48 sm:flex-row md:mt-24">
            <p>© 2026 Muhammad Zaidan Rahman · All rights reserved.</p>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group inline-flex cursor-pointer flex-col items-center gap-1 font-medium text-[#F2F5F0]/70 transition-colors hover:text-[#A7D796] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]"
            >
              <ChevronsUp
                aria-hidden="true"
                className="h-4 w-4 text-[#A7D796] transition-transform duration-300 group-hover:-translate-y-1"
              />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
