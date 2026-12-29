"use client";

import { FrostedFolder } from "@/components/FrostedFolder";
import { achievementsData, projectsData } from "@/data/works";

/**
 * Minimalist 2-Folder Frosted-Glass "Works" Section (id="works")
 *
 * - Displays ONLY 2 sculptural 3D frosted-glass folders ("Projects" & "Achievement") centered on a spacious topographic canvas.
 * - Zero clutter: no big section heading, no subtitle, no interaction micro-instructions.
 */
export function WorksSection() {
  const projectPreviews = projectsData.map((p) => p.coverImage);
  const achievementPreviews = achievementsData.map((a) => a.image);

  return (
    <section
      id="works"
      aria-label="Projects and Achievement folders"
      className="relative flex min-h-[92svh] w-full scroll-mt-12 items-center justify-center overflow-hidden bg-transparent px-6 py-28"
    >

      {/* Centered 2-Folder Grid (z-20, above SandBrushOverlay) */}
      <div className="relative z-20 grid w-full max-w-5xl grid-cols-1 items-center justify-items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
        <FrostedFolder
          title="Projects"
          targetRoute="/projects"
          previewImages={projectPreviews}
        />
        <FrostedFolder
          title="Achievement"
          targetRoute="/achievement"
          previewImages={achievementPreviews}
        />
      </div>
    </section>
  );
}

export default WorksSection;
