"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Award, BadgeCheck, FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { SpotlightTiltCard } from "@/components/ui/SpotlightTiltCard";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SPRING_NAV } from "@/lib/motion";
import type { CredentialItem } from "@/types/portfolio";
import type { ShowcaseTab } from "./GlassFolders";
import { cn } from "@/lib/cn";

interface PortfolioShowcaseProps {
  activeTab: ShowcaseTab;
  onTabChange: (tab: ShowcaseTab) => void;
}

export function PortfolioShowcase({
  activeTab,
  onTabChange,
}: PortfolioShowcaseProps) {
  const [selectedCred, setSelectedCred] = useState<CredentialItem | null>(null);

  const { projects, certificates, awards } = PORTFOLIO_DATA;

  const tabs: { id: ShowcaseTab; label: string; count: number }[] = [
    { id: "projects", label: "Projects", count: projects.length },
    { id: "certificates", label: "Certificates", count: certificates.length },
    { id: "awards", label: "Awards", count: awards.length },
  ];

  return (
    <section
      id="works"
      className="bg-topo-pattern relative scroll-mt-20 bg-[#14211A] px-5 py-20 sm:px-8 lg:px-16"
    >
      <div id="portfolio" className="sr-only" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        {/* Header & Frameless Underline-Glow Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#2E463B]/60 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#67B7C4] uppercase">
              03 // SELECTED WORKS &amp; VERIFIED CREDENTIALS
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[#F2F5F0] sm:text-5xl">
              Portfolio Showcase
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Kategori Portofolio"
            className="inline-flex flex-wrap items-center gap-7"
          >
            {tabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onTabChange(t.id)}
                  className={cn(
                    "relative min-h-[42px] bg-transparent py-2 text-sm font-bold tracking-wide transition-colors focus-visible:outline-none cursor-pointer",
                    active ? "text-[#A7D796]" : "text-[#A5B8AE] hover:text-[#F2F5F0]"
                  )}
                >
                  <span>
                    {t.label} <span className="font-mono text-xs opacity-70">({t.count})</span>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="showcase-tab-underline"
                      transition={SPRING_NAV}
                      className="underline-glow-bar absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#A7D796]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: FRAMELESS EDITORIAL PROJECTS GRID */}
        {activeTab === "projects" && (
          <div className="flex flex-col gap-12">
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <SpotlightTiltCard key={project.slug} className="group flex flex-col gap-4">
                  {/* Clean Frameless Nature-Framed Thumbnail */}
                  <div className="relative h-52 w-full overflow-hidden rounded-2xl">
                    <Image
                      src={project.natureImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${project.gradient[0]}CC 0%, ${project.gradient[1]}77 100%)`,
                      }}
                    />
                    <span className="absolute top-3.5 left-4 font-mono text-[10px] font-bold tracking-[0.14em] text-[#A7D796] uppercase drop-shadow">
                      {project.category} · {project.year}
                    </span>
                    <p className="absolute right-4 bottom-3.5 left-4 font-mono text-[11px] font-medium text-[#F2F5F0]/90 drop-shadow">
                      {project.role}
                    </p>
                  </div>

                  {/* Frameless Editorial Body */}
                  <div className="relative z-10 flex flex-1 flex-col justify-between gap-4 px-0.5">
                    <div>
                      <h3 className="font-display text-xl font-bold leading-snug text-[#F2F5F0] transition-colors group-hover:text-[#A7D796]">
                        {project.shortTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A5B8AE]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <Badge key={tech} tone="pine">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-[#2E463B]/60 pt-2">
                        <div className="flex items-center gap-5">
                          {project.githubUrl && (
                            <Button
                              href={project.githubUrl}
                              external
                              variant="primary"
                              className="min-h-[36px] text-xs"
                            >
                              <FolderGit2 className="h-3.5 w-3.5" />
                              GitHub
                            </Button>
                          )}
                          {project.liveUrl && (
                            <Button
                              href={project.liveUrl}
                              external
                              variant="outline"
                              className="min-h-[36px] text-xs"
                            >
                              Live Demo
                            </Button>
                          )}
                        </div>

                        <Button
                          href={`/project/${project.slug}`}
                          variant="secondary"
                          showArrow
                          className="min-h-[36px] font-mono text-xs"
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </SpotlightTiltCard>
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <Button href="/projects" variant="outline" showArrow>
                Open Full Searchable Projects Archive
              </Button>
            </div>
          </div>
        )}

        {/* TAB 2 & 3: FRAMELESS CERTIFICATES & AWARDS */}
        {(activeTab === "certificates" || activeTab === "awards") && (
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {(activeTab === "certificates" ? certificates : awards).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCred(item)}
                className="group relative flex flex-col justify-between gap-4 border-b border-[#2E463B]/65 bg-transparent pb-6 text-left transition-all duration-300 focus-visible:outline-none cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={item.accent}>
                      {item.type === "certificate" ? (
                        <BadgeCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Award className="h-3.5 w-3.5" />
                      )}
                      {item.credentialId}
                    </Badge>
                    <ArrowUpRight className="h-4 w-4 text-[#A5B8AE] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A7D796]" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#F2F5F0] transition-colors group-hover:text-[#A7D796]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#67B7C4]">
                    {item.issuer}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A5B8AE]">
                    {item.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between font-mono text-xs text-[#A5B8AE]">
                  <span>{item.date}</span>
                  <span className="text-[#A7D796]">Inspect Lightbox ↗</span>
                </div>
                {/* Underline glow sweep on click/hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] origin-left scale-x-0 bg-[#A7D796] transition-transform duration-300 group-hover:scale-x-100 group-active:underline-glow-bar"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Credential Lightbox Modal */}
      <Modal
        open={Boolean(selectedCred)}
        onClose={() => setSelectedCred(null)}
        title={selectedCred?.title ?? ""}
        subtitle={
          selectedCred
            ? `${selectedCred.issuer} · ${selectedCred.date}`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {selectedCred && (
          <div className="relative overflow-hidden rounded-2xl border border-[#2E463B] bg-gradient-to-br from-[#111C16] via-[#1B2C24] to-[#163038] p-8 text-center">
            <Badge tone={selectedCred.accent} className="mb-4">
              {selectedCred.credentialId}
            </Badge>
            <h4 className="font-display text-2xl font-extrabold text-[#F2F5F0] sm:text-3xl">
              {selectedCred.title}
            </h4>
            <p className="mt-2 text-sm font-semibold text-[#67B7C4]">
              {selectedCred.issuer}
            </p>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#A5B8AE]">
              {selectedCred.summary}
            </p>
            <p className="mt-6 font-mono text-xs text-[#A7D796]">
              Awarded to Muhammad Zaidan Rahman · {selectedCred.date}
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
