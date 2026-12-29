"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import { ScrollProgressRail } from "@/components/layout/ScrollProgressRail";
import { MicroPreloader } from "@/components/layout/MicroPreloader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import type { ShowcaseTab } from "@/components/sections/GlassFolders";

const CommandPalette = dynamic(
  () => import("@/components/features/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false },
);

const CvPreviewModal = dynamic(
  () => import("@/components/features/CvPreviewModal").then((m) => m.CvPreviewModal),
  { ssr: false },
);

export type ThemeMode = "dark" | "light";

interface PortfolioUIContextValue {
  activeTab: ShowcaseTab;
  setActiveTab: (tab: ShowcaseTab) => void;
  openCv: () => void;
  cmdOpen: boolean;
  setCmdOpen: (open: boolean) => void;
  theme: ThemeMode;
  toggleTheme: (origin?: { x: number; y: number }) => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | null>(null);
const THEME_KEY = "zaidan_theme_v1";

export function PortfolioUIProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("projects");
  const [cvOpen, setCvOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY) as ThemeMode | null;
    const initial: ThemeMode = saved === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: ThemeMode = theme === "dark" ? "light" : "dark";
      const apply = () => {
        setTheme(next);
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
      };

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (prefersReduced || !doc.startViewTransition) {
        apply();
        return;
      }

      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? 48;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = doc.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [theme],
  );

  return (
    <PortfolioUIContext.Provider
      value={{
        activeTab,
        setActiveTab,
        openCv: () => setCvOpen(true),
        cmdOpen,
        setCmdOpen,
        theme,
        toggleTheme,
      }}
    >
      <ScrollProgressRail />
      <MicroPreloader />
      <CustomCursor />
      {children}
      {cmdOpen ? <CommandPalette /> : null}
      {cvOpen ? <CvPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} /> : null}
    </PortfolioUIContext.Provider>
  );
}

export function usePortfolioUI() {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) {
    throw new Error("usePortfolioUI must be used inside <PortfolioUIProvider>");
  }
  return ctx;
}
