"use client";

import { ContactHub } from "@/components/sections/ContactHub";
import { GuestbookPanel } from "@/components/features/GuestbookPanel";
import type { GuestbookComment } from "@/types/portfolio";

export interface ContactSectionProps {
  initialComments: GuestbookComment[];
  initialTotal: number;
  initialHasMore: boolean;
}

/**
 * Interactive 2-Column Contact & Live Guestbook Section (id="contact")
 *
 * - Matte Evergreen (#111C16) canvas with subtle inline SVG topographic contours matching ExperienceSection & WorksSection.
 * - Zero clutter: no section numbering, no "COMMUNITY WALL" kicker, no disclaimers.
 */
export function ContactSection({
  initialComments,
  initialTotal,
  initialHasMore,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-label="Contact and live guestbook"
      className="relative w-full scroll-mt-12 overflow-hidden bg-transparent"
    >

      {/* Balanced 12-Column Layout with Thin Seamless Center Divider (z-20, above SandBrushOverlay) */}
      <div className="relative z-20 mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 py-28 md:px-12 md:py-36 lg:grid-cols-12 lg:gap-20">
        {/* Seamless vertical fading hairline on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-28 bottom-28 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F2F5F0]/14 to-transparent lg:block"
        />

        <div className="lg:col-span-6">
          <ContactHub />
        </div>

        {/* Seamless horizontal fading hairline on mobile/tablet */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#F2F5F0]/14 to-transparent lg:hidden"
        />

        <div className="lg:col-span-6">
          <GuestbookPanel
            initialComments={initialComments}
            initialTotal={initialTotal}
            initialHasMore={initialHasMore}
          />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
