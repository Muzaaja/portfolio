"use client";

import { useState } from "react";
import { FloatingMascotNavbar } from "@/components/layout/FloatingMascotNavbar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { WorksSection } from "@/components/WorksSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { SandIndentCanvas } from "@/components/SandIndentCanvas";
import { CvPreviewModal } from "@/components/features/CvPreviewModal";
import type { GuestbookComment } from "@/types/portfolio";

interface LandingClientProps {
  initialComments: GuestbookComment[];
  initialTotal: number;
  initialHasMore: boolean;
}

export function LandingClient({
  initialComments,
  initialTotal,
  initialHasMore,
}: LandingClientProps) {
  const [cvOpen, setCvOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#111C16] text-[#F2F5F0]">
      {/* Continuous Self-Healing Sand Indentation Canvas across About, Experience, Works, Contact (ZERO section clipping) */}
      <SandIndentCanvas
        indentRadius={40}
        indentDepth={0.9}
        healSpeed={0.0085}
        grainOpacity={0.72}
        accentTint="sand"
      />

      <FloatingMascotNavbar />

      <main className="relative z-10">
        {/* 01 / 4-Layer 4K Coastal Sunrise Parallax Hero Portal */}
        <HeroSection />

        {/* 02A / 2-Stage Scroll-Morphing Editorial About Me Section (#about) — flows directly beneath Hero */}
        <AboutSection onOpenCv={() => setCvOpen(true)} />

        {/* 02B / Unified Experience Section (Centered Timeline + Draggable Tech Stickers, #experience) */}
        <ExperienceSection />

        {/* 03 / Minimalist 2-Folder Frosted-Glass Works Section (#works -> /projects & /achievement) */}
        <WorksSection />

        {/* 04 / Interactive Contact & Live Guestbook Section (#contact) */}
        <ContactSection
          initialComments={initialComments}
          initialTotal={initialTotal}
          initialHasMore={initialHasMore}
        />
      </main>

      {/* 05 / Nocturnal Coastal Silhouette Footer */}
      <Footer />

      {/* Global Overlays */}
      <CvPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} />
      <CommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onOpenCv={() => setCvOpen(true)}
      />
    </div>
  );
}
