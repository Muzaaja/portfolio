import { PROFILE, EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from "./profile";
import { PROJECTS, getProjectBySlug } from "./projects";
import { CREDENTIALS, POLAROIDS } from "./credentials";
import { FAQ_ITEMS } from "./faq";
import { NATURE_MEDIA } from "./nature-media";

export interface TechSticker {
  id: string;
  label: string;
  category: string;
  bg: string;
  fg: string;
  border: string;
}

export const FOOTER_TECH_STICKERS: TechSticker[] = [
  { id: "nextjs", label: "Next.js 15", category: "Framework", bg: "#1B2C24", fg: "#F2F5F0", border: "#A7D796" },
  { id: "typescript", label: "TypeScript", category: "Language", bg: "#182E30", fg: "#67B7C4", border: "#67B7C4" },
  { id: "tailwind", label: "Tailwind v4", category: "Styling", bg: "#1C3329", fg: "#A7D796", border: "#355345" },
  { id: "laravel", label: "PHP · Laravel", category: "Full-Stack", bg: "#22362C", fg: "#F2F5F0", border: "#A7D796" },
  { id: "python", label: "Python · AI", category: "Agentic AI", bg: "#182E30", fg: "#F2F5F0", border: "#67B7C4" },
  { id: "figma", label: "Figma UI/UX", category: "Design", bg: "#A7D796", fg: "#0F1A14", border: "#8EC67B" },
  { id: "gsap", label: "GSAP Scroll", category: "Motion", bg: "#1B2C24", fg: "#A7D796", border: "#2E463B" },
  { id: "motion", label: "Motion React", category: "Motion", bg: "#22362C", fg: "#67B7C4", border: "#2E463B" },
  { id: "supabase", label: "Supabase", category: "Database", bg: "#1C3329", fg: "#A7D796", border: "#A7D796" },
  { id: "mysql", label: "MySQL", category: "Database", bg: "#182E30", fg: "#67B7C4", border: "#294E54" },
  { id: "git", label: "Git & GitHub", category: "Workflow", bg: "#1B2C24", fg: "#F2F5F0", border: "#2E463B" },
  { id: "lenis", label: "Lenis Smooth", category: "Scroll", bg: "#67B7C4", fg: "#0F1A14", border: "#67B7C4" },
];

export const PORTFOLIO_DATA = {
  heroTitleTop: "WELCOME TO MY",
  heroTitleAccent: "PORTFOLIO",
  profile: PROFILE,
  education: EDUCATION_TIMELINE,
  experience: EXPERIENCE_TIMELINE,
  projects: PROJECTS,
  credentials: CREDENTIALS,
  certificates: CREDENTIALS.filter((c) => c.type === "certificate"),
  awards: CREDENTIALS.filter((c) => c.type === "award"),
  polaroids: POLAROIDS,
  faq: FAQ_ITEMS,
  natureMedia: NATURE_MEDIA,
  stickers: FOOTER_TECH_STICKERS,
};

export {
  PROFILE,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PROJECTS,
  getProjectBySlug,
  CREDENTIALS,
  POLAROIDS,
  FAQ_ITEMS,
  NATURE_MEDIA,
};
