import type { ProfileData, TimelineEntry } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  name: "Muhammad Zaidan Rahman",
  shortName: "Zaidan",
  brandMark: "ZAIDAN™",
  role: "Software Engineering Student · Technical Coordinator, Full-Stack Web & UI/UX",
  headline: "WELCOME TO MY\nPORTOFOLIO",
  location: "Bandung, Jawa Barat · Indonesia",
  availability: "Open for Projects & Internships · Replies <24h",
  bio: "Mahasiswa semester 5 Rekayasa Perangkat Lunak Universitas Pendidikan Indonesia (IPK 3,87/4,00) dengan minat kuat pada Software Development, Full-Stack Web, koordinasi teknis tim, serta eksplorasi Agentic AI & Machine Learning. Terbiasa menjembatani UI/UX (Figma) hingga implementasi aplikasi web yang terstruktur, fungsional, dan nyaman digunakan.",
  email: "muhm.zaidan.rahman@gmail.com",
  phone: "0813-2180-3535",
  whatsappUrl: "https://wa.me/6281321803535?text=Halo%20Zaidan,%20saya%20tertarik%20untuk%20berkolaborasi!",
  cvHtmlPath: "/cv/CV_Muhammad_Zaidan_Rahman.html",
  metrics: [
    { value: "3.87", label: "GPA / 4.00 · UPI" },
    { value: "9+", label: "Web & AI Projects" },
    { value: "7+", label: "Leadership Roles" },
  ],
  socials: [
    {
      name: "LinkedIn",
      handle: "muhammad-zaidan-rahman-upi ↗",
      url: "https://linkedin.com/in/muhammad-zaidan-rahman-upi",
      tone: "lake",
    },
    {
      name: "GitHub",
      handle: "@Muzaaja ↗",
      url: "https://github.com/Muzaaja",
      tone: "sage",
    },
    {
      name: "WhatsApp",
      handle: "0813-2180-3535 ↗",
      url: "https://wa.me/6281321803535",
      tone: "sage",
    },
    {
      name: "Email Direct",
      handle: "muhm.zaidan.rahman@gmail.com ↗",
      url: "mailto:muhm.zaidan.rahman@gmail.com",
      tone: "lake",
    },
  ],
  technicalSkills: [
    {
      category: "Full-Stack & Web",
      items: ["Next.js", "TypeScript", "PHP (Laravel)", "HTML5 / CSS3", "Tailwind CSS", "MySQL", "Supabase"],
    },
    {
      category: "AI & Programming",
      items: ["Python", "Agentic AI Workflows", "Machine Learning", "AI / LLM Web Integration"],
    },
    {
      category: "Product Design & UI/UX",
      items: ["Figma", "Design Systems", "Wireframing", "Prototyping", "Information Architecture"],
    },
    {
      category: "Collaboration & Workflow",
      items: ["Git & GitHub", "Technical Coordination", "System Flow Planning", "Client Negotiation"],
    },
  ],
  coreCompetencies: [
    "Technical Team Leadership & Delegation",
    "Stakeholder & Client Negotiation",
    "Cross-Functional Team Communication",
    "Analytical Problem Solving",
    "Project & Timeline Coordination",
    "UI/UX-to-Code Bridging",
  ],
};

export const EDUCATION_TIMELINE: TimelineEntry[] = [
  {
    id: "edu-upi",
    organization: "Universitas Pendidikan Indonesia (UPI) — Kampus Cibiru",
    role: "S1 Rekayasa Perangkat Lunak · IPK 3,87 / 4,00",
    period: "2024 – Sekarang (Perkiraan Lulus: 2027)",
    badge: "Undergraduate",
    summary:
      "Berfokus pada rekayasa perangkat lunak full-stack, arsitektur sistem, UI/UX engineering, serta eksplorasi Agentic AI dan Machine Learning.",
  },
  {
    id: "edu-focus",
    organization: "Self-Directed Research & Engineering Tracks",
    role: "Full-Stack Web, Agentic AI & Product Design Systems",
    period: "2024 – 2026 · Bandung, Jawa Barat",
    badge: "Specialization",
    summary:
      "Aktif memimpin tim lintas peran dari perancangan Figma hingga implementasi Laravel, Python, dan Next.js modern.",
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: "exp-indigohub",
    organization: "Kunjungan Industri — IndigoHub Telkom CorpU",
    role: "Ketua Pelaksana · Koordinasi Teknis & Eksternal",
    period: "Juli 2025",
    badge: "Leadership",
    summary:
      "Memimpin koordinasi lintas divisi, penyusunan agenda teknis, serta komunikasi eksternal bersama mitra IndigoHub Telkom CorpU hingga kegiatan kunjungan industri mahasiswa RPL terlaksana sesuai rencana.",
  },
  {
    id: "exp-himarpl",
    organization: "HIMARPL Kabinet Devoria — Departemen PSDO",
    role: "Staf Departemen PSDO · Kaderisasi & Evaluasi Internal",
    period: "2025",
    badge: "Organization",
    summary:
      "Merancang dan menjalankan program kaderisasi mahasiswa baru serta pendampingan evaluasi kapasitas internal pengurus himpunan.",
  },
  {
    id: "exp-mediavisual",
    organization: "FUNMATCH & Dies Natalis RPL",
    role: "Ketua Divisi Media Visual · Design System & Publikasi",
    period: "Jun & Nov 2025",
    badge: "Creative Lead",
    summary:
      "Mengarahkan sistem desain publikasi, komunikasi visual, dan konsistensi identitas acara lintas kanal digital.",
  },
  {
    id: "exp-rpl-gts",
    organization: "RPL Goes To School (SMKN 13 & SMK Assalaam Bandung)",
    role: "Ketua Divisi Logistik & Operasional Lapangan",
    period: "September 2025",
    badge: "Operations",
    summary:
      "Mengelola kebutuhan operasional dan koordinasi teknis lapangan bersama mitra sekolah kejuruan di Bandung.",
  },
];
