export type ProjectCategory = "Web App" | "AI Platform" | "UI/UX Design" | "Commercial";

export interface ProfileData {
  name: string;
  shortName: string;
  brandMark: string;
  role: string;
  headline: string;
  location: string;
  availability: string;
  bio: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  cvHtmlPath: string;
  metrics: { value: string; label: string }[];
  socials: {
    name: string;
    handle: string;
    url: string;
    tone: "sage" | "lake";
  }[];
  technicalSkills: {
    category: string;
    items: string[];
  }[];
  coreCompetencies: string[];
}

export interface TimelineEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  badge: string;
  summary: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  role: string;
  year: string;
  timeline: string;
  impact: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string;
  techStack: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  gradient: [string, string];
  natureImage: string;
  featured: boolean;
}

export interface CredentialItem {
  id: string;
  type: "certificate" | "award";
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  summary: string;
  accent: "sage" | "lake";
}

export interface PolaroidItem {
  id: string;
  caption: string;
  location: string;
  image: string;
  rotation: number;
}

export interface FaqItem {
  id: string;
  category: "Kolaborasi" | "Tech Stack" | "Ketersediaan";
  question: string;
  answer: string;
}

export interface GuestbookComment {
  id: string;
  author_name: string;
  message: string;
  avatar_url?: string | null;
  is_pinned?: boolean;
  created_at: string;
}
