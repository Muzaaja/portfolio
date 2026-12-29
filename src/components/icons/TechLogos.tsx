import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiLaravel,
  SiPhp,
  SiPython,
  SiSupabase,
  SiMysql,
  SiFigma,
  SiGit,
  SiGithub,
  SiGreensock,
  SiFramer,
} from "react-icons/si";

export interface TechLogoSpec {
  id: string;
  name: string;
  category: string;
  desktopSize: number; // 88px - 116px
  mobileSize: number;  // 60px - 76px
  color: string;
  halo: string;        // #A7D796 (sage) or #67B7C4 (lake)
  whatItIs: string;
  mySkill: string;
  relation: string;
  relatedProjects: { label: string; slug?: string }[];
  Icon: IconType;
}

export const TECH_LOGOS: TechLogoSpec[] = [
  {
    id: "nextjs",
    name: "NEXT.JS",
    category: "Full-Stack React Framework",
    desktopSize: 112,
    mobileSize: 74,
    color: "#F2F5F0",
    halo: "#A7D796",
    whatItIs:
      "Framework React full-stack berbasis App Router untuk membangun web modern dengan SSG/SSR, Server Actions, dan optimasi SEO tinggi.",
    mySkill:
      "Membangun arsitektur halaman statis & dinamis, Server Actions tervalidasi Zod, optimasi Core Web Vitals, dan integrasi full-stack TypeScript.",
    relation:
      "Menjadi fondasi utama website portofolio ini beserta alur kerja pengembangan web modern berkecepatan tinggi.",
    relatedProjects: [{ label: "Interactive Nature Portfolio" }],
    Icon: SiNextdotjs,
  },
  {
    id: "react",
    name: "REACT",
    category: "Interactive UI Architecture",
    desktopSize: 108,
    mobileSize: 72,
    color: "#61DAFB",
    halo: "#67B7C4",
    whatItIs:
      "Library JavaScript berbasis komponen untuk membangun antarmuka web yang reaktif, modular, dan mudah dipelihara.",
    mySkill:
      "Merancang arsitektur komponen reusable, state management yang bersih, hooks kustom, serta animasi antarmuka responsif.",
    relation:
      "Menjembatani desain komponen Figma menjadi elemen web interaktif yang konsisten di desktop maupun mobile.",
    relatedProjects: [{ label: "Interactive Nature Portfolio" }],
    Icon: SiReact,
  },
  {
    id: "typescript",
    name: "TYPESCRIPT",
    category: "Type-Safe Engineering",
    desktopSize: 98,
    mobileSize: 66,
    color: "#3B82F6",
    halo: "#67B7C4",
    whatItIs:
      "Superset JavaScript dengan sistem tipe statis yang mencegah bug sejak tahap penulisan kode dan mempermudah kolaborasi tim.",
    mySkill:
      "Menyusun kontrak tipe data terpusat, validasi skema runtime bersama Zod, serta menjaga keandalan codebase full-stack.",
    relation:
      "Digunakan bersama Next.js & React agar struktur data proyek, API, dan UI selalu sinkron tanpa error tersembunyi.",
    relatedProjects: [{ label: "Interactive Nature Portfolio" }],
    Icon: SiTypescript,
  },
  {
    id: "tailwindcss",
    name: "TAILWIND CSS",
    category: "Design Token Styling",
    desktopSize: 106,
    mobileSize: 70,
    color: "#38BDF8",
    halo: "#67B7C4",
    whatItIs:
      "Framework CSS utility-first yang memungkinkan translasi design token (warna, tipografi, spacing) langsung ke kode secara presisi.",
    mySkill:
      "Menerapkan CSS variables semantik dari Figma, layout responsif tanpa horizontal clipping, serta styling frameless editorial.",
    relation:
      "Menghubungkan Design System Figma langsung ke kode produksi dengan konsistensi visual 1:1.",
    relatedProjects: [{ label: "Interactive Nature Portfolio" }],
    Icon: SiTailwindcss,
  },
  {
    id: "laravel",
    name: "LARAVEL",
    category: "Backend & Full-Stack Web",
    desktopSize: 114,
    mobileSize: 74,
    color: "#FF4D42",
    halo: "#A7D796",
    whatItIs:
      "Framework PHP full-stack berbasis arsitektur MVC yang sangat kuat untuk manajemen database, autentikasi, dan aplikasi web bisnis.",
    mySkill:
      "Implementasi full-stack MVC, perancangan alur transaksi keuangan, CMS blog komersial klien, serta koordinasi tim developer Laravel.",
    relation:
      "Stack utama saya pada proyek manajemen keuangan, proyek komersial klien dosen, hingga berbagai aplikasi kolaborasi kampus.",
    relatedProjects: [
      { label: "Zenith Cashflow", slug: "zenith" },
      { label: "SSMM Commercial Blog", slug: "ssmm" },
      { label: "SAGU & Khaslana", slug: "sagu" },
    ],
    Icon: SiLaravel,
  },
  {
    id: "php",
    name: "PHP",
    category: "Server-Side Web Systems",
    desktopSize: 96,
    mobileSize: 64,
    color: "#8B93D6",
    halo: "#67B7C4",
    whatItIs:
      "Bahasa pemrograman server-side yang menjadi tulang punggung berbagai aplikasi web dinamis dan ekosistem Laravel.",
    mySkill:
      "Menulis logika bisnis backend terstruktur, pengolahan formulir & database MySQL, serta integrasi template antarmuka web.",
    relation:
      "Bekerja beriringan dengan Laravel & MySQL dalam membangun sistem web fungsional yang siap pakai secara komersial.",
    relatedProjects: [
      { label: "Zenith", slug: "zenith" },
      { label: "SSMM", slug: "ssmm" },
      { label: "Collaborative Web Suite", slug: "collaborative-web-suite" },
    ],
    Icon: SiPhp,
  },
  {
    id: "python",
    name: "PYTHON",
    category: "Agentic AI & LLM Pipelines",
    desktopSize: 104,
    mobileSize: 68,
    color: "#4B8BBE",
    halo: "#67B7C4",
    whatItIs:
      "Bahasa pemrograman serbaguna yang menjadi standar industri untuk Artificial Intelligence, Machine Learning, dan otomasi backend.",
    mySkill:
      "Eksplorasi Agentic AI & Machine Learning, orkestrasi prompt LLM, serta integrasi logika percakapan AI ke antarmuka web.",
    relation:
      "Digunakan sebagai otak pemrosesan percakapan reflektif pada proyek chatbot AI RUCA dan eksplorasi riset AI saya.",
    relatedProjects: [{ label: "RUCA — AI Reflective Chatbot", slug: "ruca" }],
    Icon: SiPython,
  },
  {
    id: "supabase",
    name: "SUPABASE",
    category: "PostgreSQL, RLS & Storage",
    desktopSize: 100,
    mobileSize: 66,
    color: "#3ECF8E",
    halo: "#A7D796",
    whatItIs:
      "Platform Backend-as-a-Service berbasis PostgreSQL dengan Row Level Security (RLS), autentikasi, dan Object Storage.",
    mySkill:
      "Merancang migrasi SQL, kebijakan keamanan RLS, penyimpanan avatar publik, dan integrasi aman melalui Next.js Server Actions.",
    relation:
      "Menghidupkan fitur Public Guestbook dan penyimpanan pesan Contact Form secara real-time di portofolio ini.",
    relatedProjects: [{ label: "Live Guestbook & Contact Hub" }],
    Icon: SiSupabase,
  },
  {
    id: "mysql",
    name: "MYSQL",
    category: "Relational Database Design",
    desktopSize: 94,
    mobileSize: 64,
    color: "#67B7C4",
    halo: "#67B7C4",
    whatItIs:
      "Sistem manajemen basis data relasional (RDBMS) yang andal untuk menyimpan data terstruktur seperti transaksi, pengguna, dan konten.",
    mySkill:
      "Perancangan skema tabel relasional, normalisasi data, serta optimasi query bersama Laravel dan PHP.",
    relation:
      "Menjadi penyimpanan data inti untuk pencatatan arus kas di Zenith serta proyek sistem informasi kampus.",
    relatedProjects: [
      { label: "Zenith Cashflow", slug: "zenith" },
      { label: "Rentalin & Khaslana", slug: "collaborative-web-suite" },
    ],
    Icon: SiMysql,
  },
  {
    id: "figma",
    name: "FIGMA",
    category: "UI/UX & Design Systems",
    desktopSize: 116,
    mobileSize: 76,
    color: "#A7D796",
    halo: "#A7D796",
    whatItIs:
      "Alat desain antarmuka kolaboratif untuk menyusun Information Architecture, wireframe, design system token, dan prototipe interaktif.",
    mySkill:
      "Merancang sistem desain end-to-end, user flow, wireframing, hingga bridging desain UI/UX langsung ke implementasi kode.",
    relation:
      "Titik awal hampir seluruh proyek saya—memastikan kebutuhan pengguna dan klien disepakati sebelum masuk tahap coding.",
    relatedProjects: [
      { label: "Wastrakarya UI/UX", slug: "wastrakarya" },
      { label: "RUCA Chatbot", slug: "ruca" },
      { label: "SSMM Blog", slug: "ssmm" },
    ],
    Icon: SiFigma,
  },
  {
    id: "git",
    name: "GIT",
    category: "Version Control Workflow",
    desktopSize: 90,
    mobileSize: 62,
    color: "#F05032",
    halo: "#A7D796",
    whatItIs:
      "Sistem kontrol versi terdistribusi untuk melacak perubahan kode, branching fitur, dan menjaga stabilitas rilis tim.",
    mySkill:
      "Mengelola branching workflow tim lintas peran, review perubahan kode, dan penyelesaian konflik merge secara rapi.",
    relation:
      "Mendukung peran saya sebagai Technical Coordinator agar pengembangan paralel antar anggota tim berjalan sinkron.",
    relatedProjects: [
      { label: "Collaborative Web Suite", slug: "collaborative-web-suite" },
    ],
    Icon: SiGit,
  },
  {
    id: "github",
    name: "GITHUB",
    category: "Team Collaboration & CI",
    desktopSize: 102,
    mobileSize: 68,
    color: "#F2F5F0",
    halo: "#67B7C4",
    whatItIs:
      "Platform kolaborasi repositori kode, manajemen issue/PR, dan integrasi deployment otomatis ke Vercel.",
    mySkill:
      "Koordinasi repositori proyek tim, dokumentasi teknis README/blueprint, serta pengelolaan rilis portofolio dan proyek kampus.",
    relation:
      "Menghubungkan seluruh hasil kerja tim di @Muzaaja langsung ke pipeline deployment produksi.",
    relatedProjects: [{ label: "github.com/Muzaaja" }],
    Icon: SiGithub,
  },
  {
    id: "gsap",
    name: "GSAP",
    category: "Scroll-Scrubbed Choreography",
    desktopSize: 96,
    mobileSize: 64,
    color: "#88CE02",
    halo: "#A7D796",
    whatItIs:
      "Engine animasi performa tinggi berbasis GPU dengan plugin ScrollTrigger untuk koreografi parallax dan transisi berbasis scroll.",
    mySkill:
      "Membangun 7-layer parallax hero, sinkronisasi ticker dengan Lenis smooth scroll, serta cleanup memori `gsap.context()`.",
    relation:
      "Menghidupkan atmosfer alam interaktif 60fps pada Hero dan galeri Polaroid di portofolio ini.",
    relatedProjects: [{ label: "7-Layer Alpine Parallax Hero" }],
    Icon: SiGreensock,
  },
  {
    id: "framer",
    name: "FRAMER MOTION",
    category: "Tactile Spring Interactions",
    desktopSize: 88,
    mobileSize: 60,
    color: "#F2F5F0",
    halo: "#A7D796",
    whatItIs:
      "Library animasi deklaratif React untuk mikro-interaksi berbasis pegas (spring), layout transitions (`layoutId`), dan modal halus.",
    mySkill:
      "Merancang transisi spring pada Ghost Mascot Navbar, sliding underline tabs, morphing modal, dan animasi aksesibel.",
    relation:
      "Bekerja berdampingan dengan GSAP untuk memberikan rasa taktil dan hidup pada setiap interaksi klik & navigasi.",
    relatedProjects: [{ label: "Mascot Navbar & Interactive UI" }],
    Icon: SiFramer,
  },
];
