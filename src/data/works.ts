export type WorkProjectCategory = "Web App" | "AI" | "UI/UX";
export type WorkAchievementCategory = "Certificates" | "Awards";

export interface WorkProjectItem {
  id: string;
  title: string;
  shortSubtitle: string;
  year: string;
  category: WorkProjectCategory;
  coverImage: string;
  galleryImages?: string[];
  role: string;
  summary: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface WorkAchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: WorkAchievementCategory;
  image: string;
  credentialUrl?: string;
}

export const projectsData: WorkProjectItem[] = [
  {
    id: "ruca",
    title: "RUCA — AI Reflective Chatbot",
    shortSubtitle: "Reflective consultation web chatbot powered by Python & LLM pipelines.",
    year: "2025",
    category: "AI",
    coverImage: "/images/projects/ruca.svg",
    role: "Team Lead, Full-Stack Developer & UI/UX",
    summary:
      "Aplikasi web chatbot AI reflektif dengan alur konsultasi terstruktur yang dirancang di Figma dan dihubungkan ke pipeline LLM berbasis Python.",
    techStack: ["Python", "AI/LLM", "Figma", "HTML5/CSS3"],
    githubUrl: "https://github.com/Muzaaja",
  },
  {
    id: "zenith",
    title: "Zenith — Cashflow Web App",
    shortSubtitle: "Personal finance and cashflow monitoring platform built with Laravel.",
    year: "2025",
    category: "Web App",
    coverImage: "/images/projects/zenith.svg",
    role: "Team Lead, Full-Stack Developer & UI/UX",
    summary:
      "Aplikasi pencatatan dan pemantauan arus kas pribadi berbasis Laravel dan MySQL dengan ringkasan transaksi yang rapi dan cepat digunakan.",
    techStack: ["Laravel", "MySQL", "Figma", "Tailwind CSS"],
    githubUrl: "https://github.com/Muzaaja",
  },
  {
    id: "ssmm",
    title: "SSMM — Commercial Personal Blog",
    shortSubtitle: "Production editorial blog platform delivered for an academic client.",
    year: "2025",
    category: "Web App",
    coverImage: "/images/projects/ssmm.svg",
    role: "Web Developer & Project Coordinator",
    summary:
      "Website blog pribadi siap pakai secara komersial untuk klien dosen, mencakup desain antarmuka editorial hingga serah terima produksi.",
    techStack: ["Laravel", "HTML5/CSS3", "Figma"],
    githubUrl: "https://github.com/Muzaaja",
  },
  {
    id: "wastrakarya",
    title: "Wastrakarya — Batik Education UI/UX",
    shortSubtitle: "Interactive cultural learning architecture and high-fidelity Figma prototype.",
    year: "2025",
    category: "UI/UX",
    coverImage: "/images/projects/wastrakarya.svg",
    role: "Team Lead & UI/UX Designer",
    summary:
      "Modul edukasi digital budaya membatik dengan arsitektur informasi terstruktur, wireframe, dan prototipe interaktif penuh di Figma.",
    techStack: ["Figma", "Information Architecture", "Prototyping"],
    githubUrl: "https://github.com/Muzaaja",
  },
  {
    id: "sagu",
    title: "SAGU — PAUD Learning Generator",
    shortSubtitle: "Template-driven educational visual media generator for teachers.",
    year: "2025",
    category: "Web App",
    coverImage: "/images/projects/sagu.svg",
    role: "Coordinator, Web Developer & UI/UX",
    summary:
      "Platform web generator media pembelajaran yang membantu pendidik PAUD menyusun materi ajar visual secara cepat dan terpandu.",
    techStack: ["Laravel", "HTML5/CSS3", "Figma"],
    githubUrl: "https://github.com/Muzaaja",
  },
  {
    id: "digimap",
    title: "Digimap — Interactive Space Guide",
    shortSubtitle: "Digital wayfinding interface and collaborative spatial mapping web app.",
    year: "2025",
    category: "UI/UX",
    coverImage: "/images/projects/digimap.svg",
    role: "UI/UX & Frontend Developer",
    summary:
      "Antarmuka denah digital interaktif untuk mempermudah navigasi ruang dan eksplorasi lokasi pada lingkungan kampus secara visual.",
    techStack: ["Next.js", "TypeScript", "Figma", "Tailwind CSS"],
    githubUrl: "https://github.com/Muzaaja",
  },
];

export const achievementsData: WorkAchievementItem[] = [
  {
    id: "cert-indigohub",
    title: "Ketua Pelaksana — Kunjungan Industri",
    issuer: "IndigoHub Telkom CorpU",
    year: "2025",
    category: "Certificates",
    image: "/images/achievements/cert-indigohub.svg",
  },
  {
    id: "cert-himarpl",
    title: "Staf Departemen PSDO — Kabinet Devoria",
    issuer: "HIMARPL UPI",
    year: "2025",
    category: "Certificates",
    image: "/images/achievements/cert-himarpl.svg",
  },
  {
    id: "cert-rpl-gts",
    title: "Ketua Divisi Logistik — RPL Goes To School",
    issuer: "SMKN 13 & SMK Assalaam",
    year: "2025",
    category: "Certificates",
    image: "/images/achievements/cert-rpl-gts.svg",
  },
  {
    id: "award-ssmm",
    title: "Commercial Client Delivery — SSMM",
    issuer: "Proyek Komersial Klien Dosen",
    year: "2025",
    category: "Awards",
    image: "/images/achievements/award-ssmm.svg",
  },
  {
    id: "award-creative",
    title: "Creative Direction — FUNMATCH & Dies Natalis",
    issuer: "HIMARPL Media Visual",
    year: "2025",
    category: "Awards",
    image: "/images/achievements/award-creative.svg",
  },
  {
    id: "award-ruca",
    title: "AI Engineering Track Lead — RUCA",
    issuer: "Rekayasa Perangkat Lunak UPI",
    year: "2025",
    category: "Awards",
    image: "/images/achievements/award-ruca.svg",
  },
];
