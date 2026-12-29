"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import {
  achievementsData,
  projectsData,
  type WorkAchievementCategory,
  type WorkAchievementItem,
  type WorkProjectCategory,
  type WorkProjectItem,
} from "@/data/works";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { cn } from "@/lib/cn";

export interface GalleryPageShellProps {
  mode: "projects" | "achievement";
}

const PROJECT_FILTERS: ("All" | WorkProjectCategory)[] = [
  "All",
  "Web App",
  "AI",
  "UI/UX",
];

const ACHIEVEMENT_FILTERS: ("All" | WorkAchievementCategory)[] = [
  "All",
  "Certificates",
  "Awards",
];

export function GalleryPageShell({ mode }: GalleryPageShellProps) {
  const isProjects = mode === "projects";
  const [projectFilter, setProjectFilter] = useState<"All" | WorkProjectCategory>("All");
  const [achievementFilter, setAchievementFilter] = useState<"All" | WorkAchievementCategory>("All");
  const [selectedProject, setSelectedProject] = useState<WorkProjectItem | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<WorkAchievementItem | null>(null);

  const { stop, start } = useSmoothScroll();
  const isModalOpen = Boolean(selectedProject || selectedAchievement);

  // Lock Lenis + keyboard Escape close while lightbox/modal is open
  useEffect(() => {
    if (!isModalOpen) return;
    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setSelectedAchievement(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [isModalOpen, stop, start]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return projectsData;
    return projectsData.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const filteredAchievements = useMemo(() => {
    if (achievementFilter === "All") return achievementsData;
    return achievementsData.filter((a) => a.category === achievementFilter);
  }, [achievementFilter]);

  return (
    <div className="min-h-screen bg-[#111C16] text-[#F2F5F0]">
      {/* Minimalist Sticky Header Bar (No Home Navbar) */}
      <header className="sticky top-0 z-40 border-b border-[#F2F5F0]/8 bg-[#111C16]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Left: Frameless Back Link */}
          <Link
            href="/#works"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#F2F5F0]/75 transition-colors hover:text-[#F2F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 text-[#A7D796] transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>Back</span>
          </Link>

          {/* Right: Frameless Route Switcher */}
          <nav aria-label="Gallery switcher" className="flex items-center gap-7">
            <Link
              href="/projects"
              className={cn(
                "relative py-1.5 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-none",
                isProjects
                  ? "text-[#F2F5F0]"
                  : "text-[#F2F5F0]/45 hover:text-[#F2F5F0]"
              )}
            >
              Projects
              {isProjects && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-[#A7D796] shadow-[0_0_10px_rgba(167,215,150,0.85)]"
                />
              )}
            </Link>

            <Link
              href="/achievement"
              className={cn(
                "relative py-1.5 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-none",
                !isProjects
                  ? "text-[#F2F5F0]"
                  : "text-[#F2F5F0]/45 hover:text-[#F2F5F0]"
              )}
            >
              Achievement
              {!isProjects && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-[#A7D796] shadow-[0_0_10px_rgba(167,215,150,0.85)]"
                />
              )}
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Visual-First Gallery Container */}
      <main className="mx-auto max-w-7xl px-5 pt-12 pb-28 sm:px-8 lg:px-14">
        {/* Title & Frameless Category Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2F5F0]/8 pb-6 sm:flex-row sm:items-end">
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F2F5F0] md:text-5xl">
            {isProjects ? "Projects" : "Achievement"}
          </h1>

          <div
            role="tablist"
            aria-label="Category filter"
            className="flex flex-wrap items-center gap-6"
          >
            {(isProjects ? PROJECT_FILTERS : ACHIEVEMENT_FILTERS).map((cat) => {
              const active = isProjects
                ? projectFilter === cat
                : achievementFilter === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (isProjects) {
                      setProjectFilter(cat as "All" | WorkProjectCategory);
                    } else {
                      setAchievementFilter(cat as "All" | WorkAchievementCategory);
                    }
                  }}
                  className={cn(
                    "relative cursor-pointer py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]",
                    active
                      ? "text-[#F2F5F0]"
                      : "text-[#F2F5F0]/45 hover:text-[#F2F5F0]"
                  )}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="galleryFilterUnderline"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-[#A7D796] shadow-[0_0_10px_rgba(167,215,150,0.85)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual-First Grid (Zero Clutter — Only Image + 1 Clean Metadata Line) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {isProjects
              ? filteredProjects.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#F2F5F0]/10 bg-[#16231C] transition-colors duration-300 group-hover:border-[#A7D796]/35">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <p className="mt-3.5 truncate text-[15px] font-medium text-[#F2F5F0]">
                        <span>{project.title}</span>
                        <span className="ml-2 font-normal text-[#F2F5F0]/45">
                          · {project.year}
                        </span>
                      </p>
                    </button>
                  </motion.article>
                ))
              : filteredAchievements.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedAchievement(item)}
                      className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A7D796]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F2F5F0]/10 bg-[#16231C] transition-colors duration-300 group-hover:border-[#A7D796]/35">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <p className="mt-3.5 truncate text-[15px] font-medium text-[#F2F5F0]">
                        <span>{item.title}</span>
                        <span className="ml-2 font-normal text-[#F2F5F0]/45">
                          · {item.issuer} · {item.year}
                        </span>
                      </p>
                    </button>
                  </motion.article>
                ))}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* =====================================================================
          CLEAN INSPECTION LIGHTBOX / MODAL
      ===================================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08100C]/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#F2F5F0]/12 bg-[#131F18]/95 p-5 shadow-2xl backdrop-blur-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F2F5F0]/12 bg-[#111C16]/80 text-[#F2F5F0]/75 transition-colors hover:border-[#A7D796]/45 hover:text-[#F2F5F0]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#F2F5F0]/10 bg-[#16231C]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProject.coverImage}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F5F0] sm:text-3xl">
                    {selectedProject.title}
                  </h2>
                  <span className="font-mono text-xs text-[#A7D796]">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                </div>

                <p className="mt-1 text-sm text-[#F2F5F0]/55">
                  {selectedProject.role}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-[#F2F5F0]/80">
                  {selectedProject.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#F2F5F0]/10 pt-4 font-mono text-xs text-[#F2F5F0]/65">
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech}>· {tech}</span>
                  ))}
                </div>

                {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                  <div className="mt-6 flex flex-wrap items-center gap-7">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center gap-1.5 pb-1 text-sm font-medium text-[#F2F5F0] transition-colors hover:text-[#A7D796]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-4 w-4 text-[#A7D796] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#A7D796] shadow-[0_0_10px_rgba(167,215,150,0.85)] transition-transform duration-300 group-hover:scale-x-100" />
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center gap-1.5 pb-1 text-sm font-medium text-[#F2F5F0] transition-colors hover:text-[#A7D796]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4 text-[#A7D796] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#A7D796] shadow-[0_0_10px_rgba(167,215,150,0.85)] transition-transform duration-300 group-hover:scale-x-100" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}

        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedAchievement(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedAchievement.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08100C]/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#F2F5F0]/12 bg-[#131F18]/95 shadow-2xl backdrop-blur-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedAchievement(null)}
                aria-label="Close certificate viewer"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F2F5F0]/14 bg-[#111C16]/85 text-[#F2F5F0]/80 transition-colors hover:border-[#A7D796]/45 hover:text-[#F2F5F0]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center bg-[#0D1611] p-4 sm:p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedAchievement.image}
                  alt={selectedAchievement.title}
                  className="max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F2F5F0]/10 px-6 py-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#F2F5F0] sm:text-xl">
                    {selectedAchievement.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#F2F5F0]/55">
                    {selectedAchievement.issuer} · {selectedAchievement.year}
                  </p>
                </div>

                {selectedAchievement.credentialUrl && (
                  <a
                    href={selectedAchievement.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-1.5 pb-1 text-sm font-medium text-[#F2F5F0] transition-colors hover:text-[#A7D796]"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A7D796] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#A7D796] shadow-[0_0_10px_rgba(167,215,150,0.85)] transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
