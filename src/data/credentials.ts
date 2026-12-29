import type { CredentialItem, PolaroidItem } from "@/types/portfolio";
import { NATURE_MEDIA } from "./nature-media";

export const CREDENTIALS: CredentialItem[] = [
  // 6 Certificates
  {
    id: "cert-indigohub",
    type: "certificate",
    title: "Ketua Pelaksana — Kunjungan Industri IndigoHub Telkom CorpU",
    issuer: "HIMARPL UPI x IndigoHub Telkom CorpU",
    date: "Juli 2025",
    credentialId: "LEADERSHIP · INDUSTRIAL VISIT",
    summary:
      "Memimpin koordinasi lintas divisi, agenda teknis, dan komunikasi eksternal bersama IndigoHub Telkom CorpU untuk kunjungan industri mahasiswa RPL.",
    accent: "sage",
  },
  {
    id: "cert-himarpl",
    type: "certificate",
    title: "Staf Departemen PSDO — HIMARPL Kabinet Devoria",
    issuer: "Himpunan Mahasiswa Rekayasa Perangkat Lunak UPI",
    date: "2025",
    credentialId: "ORG · PSDO DEVORIA",
    summary:
      "Merancang dan menjalankan program kaderisasi mahasiswa baru serta evaluasi pengembangan kapasitas internal pengurus himpunan.",
    accent: "lake",
  },
  {
    id: "cert-rpl-gts",
    type: "certificate",
    title: "Ketua Divisi Logistik — RPL Goes To School",
    issuer: "SMKN 13 Bandung & SMK Assalaam Bandung",
    date: "September 2025",
    credentialId: "COMMUNITY · OUTREACH",
    summary:
      "Mengelola operasional dan koordinasi teknis lapangan dalam kegiatan pengenalan Rekayasa Perangkat Lunak di sekolah mitra.",
    accent: "sage",
  },
  {
    id: "cert-makrab",
    type: "certificate",
    title: "Ketua Divisi Acara — Malam Keakraban RPL",
    issuer: "HIMARPL UPI Kampus Cibiru",
    date: "April 2025",
    credentialId: "EVENT · PROGRAM LEAD",
    summary:
      "Menyusun rundown acara, alur koordinasi panitia, dan manajemen kegiatan keakraban angkatan Rekayasa Perangkat Lunak.",
    accent: "lake",
  },
  {
    id: "cert-stuban",
    type: "certificate",
    title: "Koordinator Publikasi & Dokumentasi — Studi Banding",
    issuer: "HIMARPL UPI Kampus Cibiru",
    date: "Mei 2025",
    credentialId: "MEDIA · DOCUMENTATION",
    summary:
      "Mengelola strategi publikasi visual dan dokumentasi resmi kegiatan studi banding organisasi antar-himpunan.",
    accent: "sage",
  },
  {
    id: "cert-mentor",
    type: "certificate",
    title: "Mentor Orientasi Mahasiswa Baru RPL",
    issuer: "Universitas Pendidikan Indonesia — Kampus Cibiru",
    date: "Oktober 2025",
    credentialId: "MENTORSHIP · ONBOARDING",
    summary:
      "Mendampingi adaptasi akademik dan pengenalan budaya kolaborasi mahasiswa baru Rekayasa Perangkat Lunak.",
    accent: "lake",
  },

  // 5 Awards & Milestones
  {
    id: "award-gpa",
    type: "award",
    title: "Academic Excellence — IPK 3,87 / 4,00",
    issuer: "S1 Rekayasa Perangkat Lunak · UPI Kampus Cibiru",
    date: "2024 – Sekarang",
    credentialId: "HONOR · TOP ACADEMIC",
    summary:
      "Mempertahankan capaian akademik tinggi sembari aktif memimpin proyek pengembangan web komersial, riset AI, dan organisasi kemahasiswaan.",
    accent: "sage",
  },
  {
    id: "award-ssmm",
    type: "award",
    title: "Commercial Client Delivery — SSMM Personal Blog",
    issuer: "Proyek Klien Dosen · Komersial",
    date: "2025",
    credentialId: "SHIPPED · COMMERCIAL",
    summary:
      "Berhasil menerjemahkan kebutuhan klien dosen secara langsung hingga tahap serah terima produksi website blog pribadi siap pakai.",
    accent: "lake",
  },
  {
    id: "award-mediavisual",
    type: "award",
    title: "Creative Direction — FUNMATCH & Dies Natalis RPL",
    issuer: "Ketua Divisi Media Visual · HIMARPL UPI",
    date: "Jun & Nov 2025",
    credentialId: "DESIGN · VISUAL SYSTEM",
    summary:
      "Mengarahkan sistem desain publikasi, identitas visual acara, dan koordinasi tim kreatif untuk dua agenda besar tahunan jurusan.",
    accent: "sage",
  },
  {
    id: "award-ruca",
    type: "award",
    title: "Team Lead & AI Integration — RUCA Reflective Chatbot",
    issuer: "Software Engineering AI Track · UPI",
    date: "2025",
    credentialId: "INNOVATION · AGENTIC AI",
    summary:
      "Memimpin integrasi full-stack LLM percakapan reflektif dengan desain antarmuka Figma yang responsif dan terstruktur.",
    accent: "lake",
  },
  {
    id: "award-wastrakarya",
    type: "award",
    title: "UI/UX Architecture Lead — Wastrakarya Batik Education",
    issuer: "Product Design Showcase · UPI",
    date: "2025",
    credentialId: "DESIGN · ARCHITECTURE",
    summary:
      "Merancang arsitektur informasi, wireframe, dan prototipe interaktif penuh untuk modul edukasi budaya membatik.",
    accent: "sage",
  },
];

export const POLAROIDS: PolaroidItem[] = [
  {
    id: "pol-1",
    caption: "Alpine Mist Peak",
    location: "01 / 06 · Mountain Serenity",
    image: NATURE_MEDIA.alpinePeak.src,
    rotation: -6,
  },
  {
    id: "pol-2",
    caption: "Twilight Coastline",
    location: "02 / 06 · Blue-Hour Waves",
    image: NATURE_MEDIA.twilightCoast.src,
    rotation: 4,
  },
  {
    id: "pol-3",
    caption: "Mossy Pine Falls",
    location: "03 / 06 · Forest Cascade",
    image: NATURE_MEDIA.mossyFalls.src,
    rotation: -4,
  },
  {
    id: "pol-4",
    caption: "Starry Aurora Lake",
    location: "04 / 06 · Nocturnal Reflection",
    image: NATURE_MEDIA.auroraLake.src,
    rotation: 5,
  },
  {
    id: "pol-5",
    caption: "Glacial Valley Dusk",
    location: "05 / 06 · Calm Horizon",
    image: NATURE_MEDIA.heroAlpine.src,
    rotation: -3,
  },
  {
    id: "pol-6",
    caption: "Aurora Pine Shore",
    location: "06 / 06 · Night Phenomenon",
    image: NATURE_MEDIA.portalAurora.src,
    rotation: 4,
  },
];
