"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderKanban,
  Home,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { usePortfolioUI } from "@/components/providers/PortfolioUIProvider";

export function CommandPalette() {
  const router = useRouter();
  const { cmdOpen, setCmdOpen, theme, toggleTheme, openCv } = usePortfolioUI();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen(!cmdOpen);
      } else if (e.key === "Escape" && cmdOpen) {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cmdOpen, setCmdOpen]);

  if (!cmdOpen) return null;

  const goSection = (id: string) => {
    setCmdOpen(false);
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${id}`);
    }
  };

  const handleCopyEmail = async () => {
    setCmdOpen(false);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast.success(`Email disalin: ${PROFILE.email}`);
    } catch {
      toast.error("Gagal menyalin email.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={() => setCmdOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#2E463B] bg-[#14211A] text-[#F2F5F0] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="flex flex-col">
          <div className="flex items-center gap-3 border-b border-[#2E463B] px-4 py-3.5">
            <Search className="h-4 w-4 text-[#A7D796]" />
            <Command.Input
              autoFocus
              placeholder="Cari section, proyek, ganti tema, atau salin email..."
              className="w-full bg-transparent text-sm text-[#F2F5F0] placeholder-[#7E9689] outline-none"
            />
            <kbd className="rounded border border-[#2E463B] bg-[#111C16] px-2 py-0.5 font-mono text-[10px] text-[#A5B8AE]">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[340px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-[#A5B8AE]">
              Tidak ada hasil yang cocok.
            </Command.Empty>

            <Command.Group
              heading="Navigasi"
              className="px-2 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-[#67B7C4] uppercase"
            >
              {[
                { label: "Home · Parallax Hero", id: "#home", icon: Home },
                { label: "About & Bento Spotlight", id: "#about", icon: User },
                { label: "Anti-Gravity Skill Sandbox", id: "#skills-sandbox", icon: Sparkles },
                { label: "Portfolio Showcase", id: "#portfolio", icon: FolderKanban },
                { label: "Contact Hub & Live Guestbook", id: "#contact", icon: Mail },
              ].map((item) => (
                <Command.Item
                  key={item.id}
                  value={item.label}
                  onSelect={() => goSection(item.id)}
                  className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796]"
                >
                  <item.icon className="h-4 w-4 opacity-80" />
                  <span>{item.label}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Proyek Unggulan"
              className="mt-2 px-2 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-[#67B7C4] uppercase"
            >
              {PROJECTS.map((p) => (
                <Command.Item
                  key={p.slug}
                  value={`${p.title} ${p.category} ${p.techStack.join(" ")}`}
                  onSelect={() => {
                    setCmdOpen(false);
                    router.push(`/project/${p.slug}`);
                  }}
                  className="mt-0.5 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796]"
                >
                  <span className="truncate">{p.shortTitle}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A5B8AE]">
                    {p.category}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Aksi Cepat"
              className="mt-2 px-2 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-[#67B7C4] uppercase"
            >
              <Command.Item
                value="Toggle Theme Dark Light Mode"
                onSelect={() => {
                  setCmdOpen(false);
                  toggleTheme();
                }}
                className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796]"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-[#A7D796]" />
                ) : (
                  <Moon className="h-4 w-4 text-[#67B7C4]" />
                )}
                <span>Ganti ke {theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
              </Command.Item>

              <Command.Item
                value="Copy Email Salin Email"
                onSelect={handleCopyEmail}
                className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796]"
              >
                <Copy className="h-4 w-4 text-[#A7D796]" />
                <span>Salin Email ({PROFILE.email})</span>
              </Command.Item>

              <Command.Item
                value="Preview Download CV Resume PDF"
                onSelect={() => {
                  setCmdOpen(false);
                  openCv();
                }}
                className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#F2F5F0] transition aria-selected:bg-[#22362C] aria-selected:text-[#A7D796]"
              >
                <FileText className="h-4 w-4 text-[#67B7C4]" />
                <span>Buka Preview &amp; Unduh CV</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
