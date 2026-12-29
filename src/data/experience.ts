export interface ExperienceItem {
  id: string;
  number: number;
  organization: string;
  monogram: string;
  logo?: string;
  role: string;
  subInfo: string;
  category: string;
  period: string;
}

export type TechStickerId =
  | "react"
  | "nextjs"
  | "typescript"
  | "python"
  | "laravel"
  | "mysql"
  | "php"
  | "tailwind"
  | "figma"
  | "git"
  | "docker"
  | "nodejs";

export interface ExperienceStickerSpec {
  id: TechStickerId;
  name: string;
  color: string;
  size: number;
  rotate: number;
  side: "left" | "right";
  /** Desktop horizontal anchor (percentage from left or right edge) */
  xPercent: number;
  /** Desktop vertical anchor (percentage from top edge) */
  yPercent: number;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "indigohub",
    number: 1,
    organization: "IndigoHub Telkom CorpU",
    monogram: "IH",
    role: "Ketua Pelaksana — Kunjungan Industri",
    subInfo: "Koordinasi Teknis & Eksternal",
    category: "Leadership",
    period: "Juli 2025",
  },
  {
    id: "himarpl",
    number: 2,
    organization: "HIMARPL Kabinet Devoria",
    monogram: "HM",
    role: "Staf Departemen PSDO",
    subInfo: "Kaderisasi & Evaluasi Internal",
    category: "Organization",
    period: "2025",
  },
  {
    id: "funmatch-dies",
    number: 3,
    organization: "FUNMATCH & Dies Natalis RPL",
    monogram: "FM",
    role: "Ketua Divisi Media Visual",
    subInfo: "Design System & Publikasi",
    category: "Creative Lead",
    period: "Jun & Nov 2025",
  },
  {
    id: "rpl-gts",
    number: 4,
    organization: "RPL Goes To School",
    monogram: "RG",
    role: "Ketua Divisi Logistik & Operasional Lapangan",
    subInfo: "SMKN 13 & SMK Assalaam Bandung",
    category: "Operations",
    period: "September 2025",
  },
];

export const EXPERIENCE_STICKERS: ExperienceStickerSpec[] = [
  // Left open canvas (6 stickers, x: 5%..16%, y: 15%..81%)
  {
    id: "react",
    name: "React",
    color: "#61DAFB",
    size: 68,
    rotate: -9,
    side: "left",
    xPercent: 6,
    yPercent: 15,
  },
  {
    id: "nextjs",
    name: "Next.js",
    color: "#141414",
    size: 62,
    rotate: 7,
    side: "left",
    xPercent: 15,
    yPercent: 29,
  },
  {
    id: "typescript",
    name: "TypeScript",
    color: "#3178C6",
    size: 60,
    rotate: -6,
    side: "left",
    xPercent: 5,
    yPercent: 44,
  },
  {
    id: "python",
    name: "Python",
    color: "#3776AB",
    size: 66,
    rotate: 9,
    side: "left",
    xPercent: 16,
    yPercent: 57,
  },
  {
    id: "laravel",
    name: "Laravel",
    color: "#FF2D20",
    size: 64,
    rotate: -8,
    side: "left",
    xPercent: 6,
    yPercent: 70,
  },
  {
    id: "mysql",
    name: "MySQL",
    color: "#4479A1",
    size: 72,
    rotate: 5,
    side: "left",
    xPercent: 15,
    yPercent: 81,
  },

  // Right open canvas (6 stickers, x: 5%..16% from right, y: 15%..81%)
  {
    id: "tailwind",
    name: "Tailwind CSS",
    color: "#06B6D4",
    size: 70,
    rotate: 8,
    side: "right",
    xPercent: 6,
    yPercent: 15,
  },
  {
    id: "figma",
    name: "Figma",
    color: "#F24E1E",
    size: 58,
    rotate: -9,
    side: "right",
    xPercent: 16,
    yPercent: 29,
  },
  {
    id: "php",
    name: "PHP",
    color: "#777BB4",
    size: 74,
    rotate: 6,
    side: "right",
    xPercent: 5,
    yPercent: 43,
  },
  {
    id: "git",
    name: "Git",
    color: "#F05032",
    size: 62,
    rotate: -7,
    side: "right",
    xPercent: 15,
    yPercent: 57,
  },
  {
    id: "docker",
    name: "Docker",
    color: "#2496ED",
    size: 72,
    rotate: 8,
    side: "right",
    xPercent: 6,
    yPercent: 70,
  },
  {
    id: "nodejs",
    name: "Node.js",
    color: "#5FA04E",
    size: 64,
    rotate: -6,
    side: "right",
    xPercent: 15,
    yPercent: 81,
  },
];
