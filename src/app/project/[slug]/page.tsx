import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CompareSlider } from "@/components/features/CompareSlider";
import { PROJECTS, getProjectBySlug } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="bg-topo-pattern min-h-screen bg-[#111C16] px-5 py-12 text-[#F2F5F0] sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        {/* Frameless Top Bar & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2E463B]/60 pb-4">
          <Button href="/#works" variant="secondary">
            <ArrowLeft className="h-4 w-4 text-[#A7D796]" />
            Back to Works
          </Button>
          <span className="font-mono text-xs text-[#A5B8AE]">
            Home / Works / {project.shortTitle}
          </span>
        </div>

        {/* Hero Title + CTAs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#67B7C4] uppercase">
              CASE STUDY · {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A5B8AE] sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <Button href={project.githubUrl} external variant="secondary" showArrow>
                <FolderGit2 className="h-4 w-4 text-[#A7D796]" />
                GitHub Repo
              </Button>
            )}
            {project.liveUrl && (
              <Button href={project.liveUrl} external variant="primary" showArrow>
                Live Demo
              </Button>
            )}
          </div>
        </div>

        {/* Interactive Before / After Draggable Compare Slider (@aceternity/compare) */}
        <CompareSlider
          title={project.title}
          subtitle={project.shortTitle}
          slug={project.slug}
          category={project.category}
          year={project.year}
          impact={project.impact}
          natureImage={project.natureImage}
          gradient={project.gradient}
        />

        {/* 2-Column Frameless Editorial Layout: Sticky TOC Rail Left + Narrative & Metrics Right */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Table of Contents & Tech Stack Rail (Frameless) */}
          <aside className="flex flex-col gap-8 lg:sticky lg:top-8 lg:col-span-4">
            <nav
              aria-label="Daftar isi studi kasus"
              className="border-l border-[#2E463B] pl-5"
            >
              <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#67B7C4] uppercase">
                TABLE OF CONTENTS
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-sm font-semibold">
                {[
                  ["#metrics", "00 / Key Metrics"],
                  ["#problem", "01 / The Problem"],
                  ["#solution", "02 / The Solution"],
                  ["#architecture", "03 / Architecture & Execution"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="inline-block py-1 text-[#A5B8AE] transition hover:text-[#A7D796]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-[#2E463B]/60 pt-6">
              <h3 className="font-display text-lg font-bold text-[#F2F5F0]">
                Technologies Used
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} tone="sage">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Narrative & Frameless Metrics */}
          <div className="flex flex-col gap-10 lg:col-span-8">
            <div
              id="metrics"
              className="grid grid-cols-1 gap-6 border-y border-[#2E463B]/65 py-6 sm:grid-cols-2"
            >
              {[
                ["ROLE", project.role],
                ["TIMELINE", project.timeline],
                ["CATEGORY", project.category],
                ["KEY OUTCOME", project.impact],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-[11px] font-bold tracking-wider text-[#67B7C4]">
                    {k}
                  </p>
                  <p className="mt-1 font-sans text-sm font-bold text-[#F2F5F0]">
                    {v}
                  </p>
                </div>
              ))}
            </div>

            {[
              ["problem", "01 / THE PROBLEM", project.problem],
              ["solution", "02 / THE SOLUTION", project.solution],
              ["architecture", "03 / ARCHITECTURE & EXECUTION", project.architecture],
            ].map(([id, heading, body]) => (
              <section key={id} id={id} className="scroll-mt-10">
                <h2 className="font-mono text-xs font-bold tracking-[0.16em] text-[#A7D796] uppercase">
                  {heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#D6E2DC]">
                  {body}
                </p>
              </section>
            ))}
          </div>
        </div>

        {/* Frameless Prev / Next Project Navigation */}
        <div className="grid grid-cols-1 gap-6 border-t border-[#2E463B]/70 pt-8 sm:grid-cols-2">
          <Link
            href={`/project/${prevProject.slug}`}
            className="group relative py-3"
          >
            <p className="font-mono text-[11px] font-bold text-[#67B7C4]">
              ← PREVIOUS PROJECT
            </p>
            <p className="mt-1 font-display text-xl font-bold text-[#F2F5F0] transition-colors group-hover:text-[#A7D796]">
              {prevProject.shortTitle}
            </p>
          </Link>
          <Link
            href={`/project/${nextProject.slug}`}
            className="group relative py-3 text-right"
          >
            <p className="font-mono text-[11px] font-bold text-[#67B7C4]">
              NEXT PROJECT →
            </p>
            <p className="mt-1 font-display text-xl font-bold text-[#F2F5F0] transition-colors group-hover:text-[#A7D796]">
              {nextProject.shortTitle}
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
