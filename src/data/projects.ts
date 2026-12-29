import type { ProjectItem } from "@/types/portfolio";
import { NATURE_MEDIA } from "./nature-media";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "ruca",
    title: "RUCA — Aplikasi Web Chatbot AI Reflektif",
    shortTitle: "RUCA — AI Reflective Chatbot",
    category: "AI Platform",
    role: "Team Lead, Full-Stack Developer & UI/UX",
    year: "2025",
    timeline: "8 Weeks · Academic & AI Track",
    impact: "Structured AI Consultation Flow",
    summary:
      "Aplikasi web chatbot AI untuk ruang konsultasi reflektif yang menggabungkan perancangan antarmuka empatik di Figma dengan integrasi pemrosesan percakapan LLM.",
    problem:
      "Mahasiswa dan pengguna muda sering kesulitan menemukan ruang refleksi yang terstruktur, responsif, dan terasa aman sebelum mengambil keputusan akademik atau personal.",
    solution:
      "Merancang alur percakapan reflektif di Figma sekaligus mengimplementasikan aplikasi web full-stack berbasis Python + HTML/CSS yang terhubung ke pipeline LLM dengan konteks terkelola.",
    architecture:
      "Frontend responsif berfokus pada keterbacaan percakapan, terhubung dengan layanan backend Python untuk prompt orchestration, pengelolaan sesi, dan respons streaming yang terstruktur.",
    techStack: ["Python", "AI/LLM Integration", "HTML5/CSS3", "Figma", "UI/UX"],
    githubUrl: "https://github.com/Muzaaja",
    liveLabel: "View Repo",
    gradient: ["#16382E", "#2D6A5F"],
    natureImage: NATURE_MEDIA.auroraLake.src,
    featured: true,
  },
  {
    slug: "zenith",
    title: "Zenith — Aplikasi Web Manajemen Keuangan",
    shortTitle: "Zenith — Cashflow Web App",
    category: "Web App",
    role: "Team Lead, Full-Stack Developer & UI/UX",
    year: "2025",
    timeline: "6 Weeks · Full-Stack Team",
    impact: "Real-Time Personal Cashflow Tracking",
    summary:
      "Aplikasi pencatatan dan pemantauan arus kas pribadi berbasis Laravel dengan hierarki ringkasan transaksi yang rapi dan mudah dipahami.",
    problem:
      "Banyak mahasiswa kesulitan memantau pengeluaran harian karena aplikasi keuangan yang terlalu rumit atau alur pencatatan transaksi yang lambat.",
    solution:
      "Memimpin koordinasi teknis tim, pemetaan fitur inti, desain antarmuka di Figma, serta implementasi full-stack Laravel untuk pencatatan pemasukan, pengeluaran, dan ringkasan saldo otomatis.",
    architecture:
      "Dibangun dengan arsitektur MVC PHP (Laravel) dan MySQL, memisahkan validasi transaksi, kategori arus kas, dan dashboard analitik ringkas.",
    techStack: ["PHP (Laravel)", "MySQL", "HTML5/CSS3", "Figma"],
    githubUrl: "https://github.com/Muzaaja",
    gradient: ["#1B3A4B", "#3B7A8C"],
    natureImage: NATURE_MEDIA.heroAlpine.src,
    featured: true,
  },
  {
    slug: "ssmm",
    title: "Share Story Make Memories (SSMM)",
    shortTitle: "SSMM — Commercial Personal Blog",
    category: "Commercial",
    role: "Web Developer & Coordinator",
    year: "2025",
    timeline: "Commercial Client Delivery",
    impact: "Production Handover to Lecturer Client",
    summary:
      "Website blog pribadi siap pakai secara komersial untuk klien dosen, mencakup penyesuaian desain antarmuka, struktur publikasi konten, hingga serah terima.",
    problem:
      "Klien dosen membutuhkan platform publikasi tulisan pribadi yang mencerminkan karakter personal, mudah dikelola mandiri, dan siap diakses publik tanpa ketergantungan platform pihak ketiga.",
    solution:
      "Berkolaborasi langsung dengan klien untuk menerjemahkan kebutuhan editorial ke dalam website berbasis Laravel, mengelola revisi antarmuka secara terstruktur hingga tahap serah terima komersial.",
    architecture:
      "Laravel CMS ringan dengan manajemen artikel, kategori cerita, struktur halaman SEO-friendly, dan tampilan baca yang tenang.",
    techStack: ["PHP (Laravel)", "HTML5/CSS3", "Figma", "Client Delivery"],
    githubUrl: "https://github.com/Muzaaja",
    gradient: ["#1C3329", "#4A7C59"],
    natureImage: NATURE_MEDIA.mossyFalls.src,
    featured: true,
  },
  {
    slug: "wastrakarya",
    title: "Wastrakarya — Aplikasi Web Edukasi Membatik",
    shortTitle: "Wastrakarya — Batik Education UI/UX",
    category: "UI/UX Design",
    role: "Team Lead & UI/UX Designer",
    year: "2025",
    timeline: "Design & Prototyping Sprint",
    impact: "End-to-End Interactive Cultural Prototype",
    summary:
      "Modul edukasi digital budaya membatik dengan arsitektur informasi terstruktur, wireframe, dan prototipe interaktif penuh di Figma.",
    problem:
      "Edukasi motif dan filosofi batik tradisional bagi generasi muda sering tersaji dalam teks panjang yang kurang interaktif.",
    solution:
      "Memimpin arah konsep tim serta bertanggung jawab penuh atas Information Architecture, wireframing, hingga high-fidelity interactive prototype yang memandu pengguna mengenal tahapan membatik secara visual.",
    architecture:
      "Sistem desain komponen Figma yang konsisten dengan alur belajar bertahap, kartu motif interaktif, dan evaluasi pemahaman.",
    techStack: ["Figma", "Information Architecture", "Prototyping", "User Flow"],
    githubUrl: "https://github.com/Muzaaja",
    gradient: ["#233B34", "#558B78"],
    natureImage: NATURE_MEDIA.alpinePeak.src,
    featured: false,
  },
  {
    slug: "sagu",
    title: "SAGU — Generator Media Pembelajaran PAUD",
    shortTitle: "SAGU — PAUD Learning Generator",
    category: "Web App",
    role: "Coordinator, Web Developer & UI/UX",
    year: "2025",
    timeline: "Collaborative Academic Project",
    impact: "Streamlined Teacher Asset Creation",
    summary:
      "Platform web generator media pembelajaran interaktif yang membantu pendidik PAUD menyusun materi ajar visual secara cepat dan terstruktur.",
    problem:
      "Guru PAUD membutuhkan waktu lama untuk merancang lembar aktivitas dan media ajar visual yang menarik secara berulang.",
    solution:
      "Mengkoordinasikan perencanaan tim dan membangun platform web dengan alur pembuatan media ajar berbasis template terpandu.",
    architecture:
      "Aplikasi web Laravel + antarmuka visual ramah pengguna dengan manajemen template dan pratinjau instan.",
    techStack: ["PHP (Laravel)", "HTML5/CSS3", "Figma", "System Flow"],
    githubUrl: "https://github.com/Muzaaja",
    gradient: ["#16323B", "#2E6F7E"],
    natureImage: NATURE_MEDIA.twilightCoast.src,
    featured: false,
  },
  {
    slug: "collaborative-web-suite",
    title: "Khaslana, Zawjan, Rentalin & Digimap",
    shortTitle: "Collaborative Web Suite (4 Apps)",
    category: "Web App",
    role: "Coordinator, Web Developer & UI/UX",
    year: "2024 – 2025",
    timeline: "Multi-Project Engineering Portfolio",
    impact: "4 Shipped Domain-Specific Web Systems",
    summary:
      "Rangkaian proyek web kolaboratif: Khaslana (dukungan UMKM), Zawjan (perjodohan syariah), Rentalin (sewa-menyewa barang), dan Digimap (denah digital interaktif).",
    problem:
      "Beragam kebutuhan domain nyata—dari digitalisasi UMKM, manajemen inventaris sewa, hingga navigasi denah—memerlukan arsitektur alur sistem yang adaptif.",
    solution:
      "Berperan aktif sebagai koordinator tim, perancang UI/UX, sekaligus pengembang web untuk menerjemahkan kebutuhan spesifik masing-masing domain menjadi produk fungsional.",
    architecture:
      "Berbasis PHP (Laravel), MySQL, dan antarmuka HTML5/CSS3 modular yang dirancang dengan alur kerja Git & GitHub kolaboratif.",
    techStack: ["PHP (Laravel)", "MySQL", "HTML5/CSS3", "Figma", "Git/GitHub"],
    githubUrl: "https://github.com/Muzaaja",
    gradient: ["#1A332B", "#3B6E5C"],
    natureImage: NATURE_MEDIA.portalAurora.src,
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
