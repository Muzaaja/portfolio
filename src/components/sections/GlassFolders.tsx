"use client";

import { useState } from "react";
import { MoreHorizontal, ArrowUpRight, FolderOpen } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

export type ShowcaseTab = "projects" | "certificates" | "awards";

interface GlassFoldersProps {
  onSelectTab: (tab: ShowcaseTab) => void;
}

const FOLDER_META: {
  id: ShowcaseTab;
  title: string;
  count: string;
  cards: [string, string, string];
  colors: [string, string, string];
}[] = [
  {
    id: "projects",
    title: "Projects",
    count: `${PORTFOLIO_DATA.projects.length} Selected Works`,
    cards: ["RUCA AI", "Zenith App", "SSMM Blog"],
    colors: ["#224C3C", "#A7D796", "#67B7C4"],
  },
  {
    id: "certificates",
    title: "Certificates",
    count: `${PORTFOLIO_DATA.certificates.length} Verified Records`,
    cards: ["IndigoHub", "HIMARPL", "RPL GTS"],
    colors: ["#1B3A4B", "#67B7C4", "#529B8E"],
  },
  {
    id: "awards",
    title: "Awards",
    count: `${PORTFOLIO_DATA.awards.length} Key Milestones`,
    cards: ["GPA 3.87", "Commercial", "Media Lead"],
    colors: ["#254032", "#8EC67B", "#A7D796"],
  },
];

export function GlassFolders({ onSelectTab }: GlassFoldersProps) {
  const [openId, setOpenId] = useState<ShowcaseTab | null>(null);
  const [menuId, setMenuId] = useState<ShowcaseTab | null>(null);
  const { scrollTo } = useSmoothScroll();

  const jumpToShowcase = (tab: ShowcaseTab) => {
    setMenuId(null);
    onSelectTab(tab);
    scrollTo("#works");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#A7D796] uppercase">
            INTERACTIVE 3D ARCHIVE FOLDERS
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#F2F5F0] sm:text-3xl">
            Click a Folder to Fan Preview Cards
          </h3>
        </div>
        <p className="font-mono text-xs text-[#A5B8AE]">
          Hover to peek · Click to open · ••• to jump
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {FOLDER_META.map((folder) => {
          const isOpen = openId === folder.id;
          return (
            <div
              key={folder.id}
              data-open={isOpen}
              className="gf-card relative h-[240px] select-none"
            >
              {/* Back Folder Tab */}
              <div className="absolute top-3 left-0 h-8 w-32 rounded-t-2xl border-t border-r border-l border-[#2E463B] bg-[#253C31]" />

              {/* Back Plate */}
              <div className="absolute top-9 right-0 bottom-0 left-0 rounded-[22px] border border-[#2E463B] bg-[#14211A]" />

              {/* Peeking / Fanned Preview Cards */}
              <div className="pointer-events-none absolute inset-x-4 top-8 h-32">
                {folder.cards.map((label, i) => {
                  const closedTransform =
                    i === 0
                      ? "translate(4px, 14px) rotate(-6deg)"
                      : i === 1
                        ? "translate(0px, 6px) rotate(1deg)"
                        : "translate(-4px, 14px) rotate(6deg)";
                  const openTransform =
                    i === 0
                      ? "translate(-18px, -36px) rotate(-13deg)"
                      : i === 1
                        ? "translate(0px, -48px) rotate(0deg)"
                        : "translate(18px, -36px) rotate(13deg)";
                  return (
                    <div
                      key={label}
                      style={{
                        backgroundColor: folder.colors[i],
                        transform: isOpen ? openTransform : closedTransform,
                      }}
                      className="gf-peek absolute top-2 left-1/2 flex h-24 w-32 -translate-x-1/2 flex-col justify-between rounded-xl border border-white/25 p-3 shadow-lg"
                    >
                      <span className="h-1.5 w-8 rounded-full bg-black/25" />
                      <span className="font-mono text-[11px] font-bold text-[#0F1A14]">
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Frosted Glass Front Flap */}
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : folder.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenId(isOpen ? null : folder.id);
                  }
                }}
                className="gf-flap absolute right-0 bottom-0 left-0 flex h-[156px] flex-col justify-between rounded-[22px] border border-[#A7D796]/30 bg-gradient-to-b from-[#253D34]/85 to-[#14241D]/96 p-5 shadow-[0_14px_30px_rgba(0,0,0,0.35)] backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A7D796] cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-[#A7D796] uppercase">
                    <FolderOpen className="h-3.5 w-3.5" />
                    {isOpen ? "OPENED" : "ARCHIVE"}
                  </span>
                  <button
                    type="button"
                    aria-label={`Opsi folder ${folder.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuId(menuId === folder.id ? null : folder.id);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#F2F5F0] transition hover:bg-[#A7D796] hover:text-[#0F1A14] cursor-pointer"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>

                <div>
                  <h4 className="font-display text-2xl font-bold text-[#F2F5F0]">
                    {folder.title}
                  </h4>
                  <p className="mt-0.5 font-mono text-xs text-[#A5B8AE]">
                    {folder.count}
                  </p>
                </div>
              </div>

              {/* Popover Menu */}
              {menuId === folder.id && (
                <div className="absolute top-16 right-4 z-30 flex w-48 flex-col rounded-2xl border border-[#2E463B] bg-[#111C16]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenId(isOpen ? null : folder.id);
                      setMenuId(null);
                    }}
                    className="rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#F2F5F0] hover:bg-[#1B2C24] cursor-pointer"
                  >
                    {isOpen ? "Close Folder" : "Open & Fan Folder"}
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToShowcase(folder.id)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#A7D796] hover:bg-[#1B2C24] cursor-pointer"
                  >
                    <span>Explore All</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
