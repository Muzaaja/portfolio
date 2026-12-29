"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Search,
  Sparkles,
  User,
  Wrench,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenCv: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onOpenCv,
}: CommandPaletteProps) {
  const router = useRouter();
  const { scrollTo, stop, start } = useSmoothScroll();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      start();
    };
  }, [open, stop, start]);

  if (!open) return null;

  const jumpTo = (selector: string) => {
    onOpenChange(false);
    setTimeout(() => scrollTo(selector), 60);
  };

  const copyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast.success(`Email disalin: ${PROFILE.email}`);
    } catch {
      toast.error("Gagal menyalin email.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={() => onOpenChange(false)}
      className="fixed inset-0 z-[110] flex items-start justify-center bg-[#08100C]/82 px-4 pt-[12vh] backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-[24px] border border-[#2E463B] bg-[#14211A] shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
      >
        <Command label="Navigasi cepat portofolio" className="flex flex-col">
          <div className="flex items-center gap-3 border-b border-[#2E463B] px-5 py-3.5">
            <Search className="h-4 w-4 text-[#A7D796]" />
            <Command.Input
              autoFocus
              placeholder="Cari section, proyek, CV, atau salin email..."
              className="w-full bg-transparent text-sm text-[#F2F5F0] placeholder:text-[#6E867B] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Tutup command palette"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B2C24] text-[#A5B8AE] hover:text-[#F2F5F0] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-3">
            <Command.Empty className="py-8 text-center font-mono text-xs text-[#A5B8AE]">
              Tidak ditemukan hasil yang cocok.
            </Command.Empty>

            <Command.Group
              heading="Navigasi Section"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[#67B7C4] [&_[cmdk-group-heading]]:uppercase"
            >
              {[
                { label: "Home — Parallax Hero", id: "#home", icon: Compass },
                { label: "About — Profil, Timelines & Folders", id: "#about", icon: User },
                { label: "Works — Portfolio Showcase", id: "#works", icon: Sparkles },
                { label: "Skills — Tech Stack & Capabilities", id: "#skills", icon: Wrench },
                { label: "Contact — Form & Live Guestbook", id: "#contact", icon: Mail },
              ].map((item) => (
                <Command.Item
                  key={item.id}
                  onSelect={() => jumpTo(item.id)}
                  className="flex min-h-[42px] items-center gap-3 rounded-xl px-3 py-2 text-sm text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796] cursor-pointer"
                >
                  <item.icon className="h-4 w-4 text-[#A7D796]" />
                  <span>{item.label}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Aksi Cepat"
              className="mt-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[#67B7C4] [&_[cmdk-group-heading]]:uppercase"
            >
              <Command.Item
                onSelect={() => {
                  onOpenChange(false);
                  onOpenCv();
                }}
                className="flex min-h-[42px] items-center gap-3 rounded-xl px-3 py-2 text-sm text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796] cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[#67B7C4]" />
                <span>Preview &amp; Print CV (Muhammad Zaidan Rahman)</span>
              </Command.Item>
              <Command.Item
                onSelect={copyEmail}
                className="flex min-h-[42px] items-center gap-3 rounded-xl px-3 py-2 text-sm text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796] cursor-pointer"
              >
                <Copy className="h-4 w-4 text-[#A7D796]" />
                <span>Salin Email: {PROFILE.email}</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Proyek & Studi Kasus"
              className="mt-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[#67B7C4] [&_[cmdk-group-heading]]:uppercase"
            >
              {PROJECTS.map((p) => (
                <Command.Item
                  key={p.slug}
                  onSelect={() => {
                    onOpenChange(false);
                    router.push(`/project/${p.slug}`);
                  }}
                  className="flex min-h-[42px] items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796] cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <FolderGit2 className="h-4 w-4 text-[#67B7C4]" />
                    <span>{p.shortTitle}</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#A5B8AE]">
                    {p.category}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
