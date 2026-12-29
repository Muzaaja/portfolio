> [!NOTE]
> **Arsip PRD Awal (v2.0 — Bahasa Indonesia):** Dokumen ini merupakan spesifikasi awal sebelum iterasi *UX Audit* dan penguncian tema **Option B: Matte Evergreen & Misty Alpine**. Untuk *Single Source of Truth* terbaru yang sinkron dengan Figma dan kode produksi, gunakan [docs/blueprint/02-prd.md](./docs/blueprint/02-prd.md) dan [docs/blueprint/03-design-contract.md](./docs/blueprint/03-design-contract.md).

# Product Requirements Document (PRD)
# Website Portofolio Interaktif Modern (Eka Wahyu–Inspired Edition)

**Versi Dokumen:** 2.0  
**Tanggal:** 24 Desember 2026  
**Status:** Siap Desain (Figma) & Implementasi  
**Referensi Utama (Primary Benchmark):** `https://ekawahyu-portofolio.vercel.app/`  
**Referensi Pendukung:** `https://bachtiar-porto.vercel.app/`, `https://magangyukid.vercel.app/`, dan `https://jiro.build/` (*Jake*, *Kade*, *Arlo Vance*, *Rollway*, *Kestrel*, *Elias Ward*)

---

## 1. Ringkasan Eksekutif & Visi Produk

Website portofolio ini dirancang sebagai **pengalaman web interaktif bergaya storytelling** yang memadukan imajinasi kreatif dan *delight* ala **Eka Wahyu** (`ekawahyu-portofolio.vercel.app`), polish micro-interaction editorial dari **Jiro Build**, struktur katalog kaya dari **Bachtiar Porto**, serta utilitas konversi praktis dari **magangyuk.id**.

Alih-alih menjadi CV digital statis, portofolio ini membawa pengunjung melewati perjalanan visual dua babak:
1. **Babak Gelap (Dark Atmospheric Story — `#030712`):** Multi-layer parallax hero, navbar melayang dengan maskot hidup, profil interaktif dengan *easter egg* rahasia, timeline pendidikan & pengalaman yang responsif, serta **3D Frosted Glass Folders** (Projects, Certificates, Awards).
2. **Transisi Portal Huruf ("PORTOFOLIO" Letter-Portal Transition):** Pengunjung memilih huruf mana pun pada kata `PORTOFOLIO` sebagai titik fokus, lalu saat scroll, kamera menembus huruf tersebut dan membalik seluruh tema dari **Midnight Dark (`#030712`)** menjadi **Crisp Editorial Light (`#F3F4F6` / `#FFFFFF`)** lengkap dengan garis kontur topografi animatif.
3. **Babak Terang (Light Interactive Showcase & Community):** Showcase bertab (*Projects*, *Certificates*, *Awards*) dengan lightbox, **Interactive Polaroid Scrapbook Gallery** yang bisa diklik untuk membuka tumpukan foto, **CV Previewer & Quick Copy**, **Contact Hub**, serta **Live Guestbook** berbasis database real-time dengan upload foto profil.

---

## 2. Perbandingan Komprehensif Website Referensi

Untuk menentukan arah produk terbaik, berikut evaluasi objektif keempat referensi berdasarkan aspek **Interaktivitas**, **Inovasi**, **Kreativitas**, **Utilitas/Konversi**, dan **Performa/UX**.

| Kriteria | Eka Wahyu (`ekawahyu-portofolio`) | Bachtiar (`bachtiar-porto`) | MagangYuk (`magangyukid`) | Jiro Build (`jiro.build` — *Jake*, *Kade*, *Arlo*) |
| :--- | :--- | :--- | :--- | :--- |
| **Skor Interaktivitas** | **9.5 / 10 (Tertinggi)** | 8.2 / 10 | 7.5 / 10 | 9.0 / 10 (per komponen) |
| **Skor Inovasi** | **9.6 / 10 (Tertinggi)** | 8.0 / 10 | 7.8 / 10 | 8.8 / 10 |
| **Skor Kreativitas** | **9.7 / 10 (Tertinggi)** | 8.5 / 10 | 7.0 / 10 | 9.2 / 10 |
| **Utilitas & Konversi** | 8.0 / 10 (Guestbook + Contact + CV) | 8.2 / 10 (Onboarding + Multi-gallery) | **9.2 / 10 (Tertinggi: Copy, Viewer, FAQ)** | 8.5 / 10 (Availability + CTA) |
| **Arah Visual** | Dark Parallax → Light Editorial Portal (`#030712` ↔ `#FFFFFF`, Accent `#2C67ED`) | Cinematic Dark (`#050505`, Blue-Violet) | Playful Neo-Brutalist Light (`#E4EAFA`, Bold Ink Borders) | Editorial Playful Light (`#F9E2E1`, `#FF5400`) & Dark Bento |
| **Fitur Paling Menonjol** | 4-Layer Parallax Hero, Mascot Navbar, Spider-Man Portrait Easter Egg, 3D Glass Folders, Letter-Portal Dark→Light Transition, Polaroid Scrapbook, Live Supabase Guestbook (186 komentar) | Visitor Intent Onboarding Gate, BTS Vertical Reels Player (160 video), Galeri 304 foto & 30+ video | Fullscreen Document/CV Viewer + Zoom, 1-Click Copy Template, 23 Filterable FAQ, QRIS Micro-Storefront | Tilted Floating Pills, Fanned `9:16` Cards, Dual-Span Text-Roll CTA, 3D Orbital Ring, Diamond Clip Reveal |
| **Kelemahan / Bug Audit** | Clipping kartu horizontal di viewport ~862px, judul Education/Experience terpotong elipsis, halaman detail proyek belum punya link Live Demo/GitHub, beban canvas + Lenis + AOS di mobile | Clipping horizontal (`md:w-[140%]`), anchor link tidak sinkron, DOM bloat (1.116 `<img>`, 160 `<video>`), SEO lemah karena `HashRouter` | Sticky topbar menimpa kartu di layar ~862px, gambar base64 inline memperberat HTML awal | Komponen terpisah-pisah (perlu dirakit jadi sistem desain yang kohesif) |

### Kesimpulan Pemenang
**`ekawahyu-portofolio.vercel.app`** adalah yang **paling interaktif, inovatif, dan kreatif** secara keseluruhan. Keunggulannya bukan sekadar animasi dekoratif, melainkan **keterlibatan aktif pengunjung**: memilih huruf portal untuk menembus tema gelap→terang, membuka folder 3D kaca untuk mengintip isi karya, menemukan *easter egg* pada foto profil, menyingkap tumpukan foto Polaroid, hingga meninggalkan jejak di **Live Guestbook** yang menciptakan ikatan komunitas.

**Strategi Produk Ini:** Menggunakan **Eka Wahyu sebagai fondasi arsitektur & pengalaman utama (80%)**, diperkaya dengan **micro-interaction CTA & tipografi Jiro Build (15%)** serta **utilitas praktis CV Viewer / Copy / FAQ ala magangyuk.id (5%)**, sambil menuntaskan seluruh bug responsivitas dan performa.

---

## 3. Target Pengguna & Persona

1. **Recruiter / Tech Lead / HR (Primary)**
   - *Tujuan:* Menilai kemampuan engineering, desain UI/UX, riwayat pendidikan/pengalaman, dan kualitas proyek dalam < 2 menit.
   - *Kebutuhan:* Akses cepat ke CV (preview + download), halaman detail proyek dengan **Live Demo & GitHub Repo**, serta performa cepat tanpa lag.
2. **Calon Klien Freelance / Event Partner (Secondary)**
   - *Tujuan:* Melihat bukti kreativitas, sertifikasi/penghargaan, dan cara menghubungi yang bebas hambatan.
   - *Kebutuhan:* Status ketersediaan jelas (`Open for Projects · Replies <24h`), 1-click copy email, form kontak tervalidasi, dan FAQ ringkas.
3. **Komunitas / Peer Developer / Pengunjung Umum (Tertiary)**
   - *Tujuan:* Mengeksplorasi detail kreatif, menemukan *easter egg*, melihat dokumentasi aktivitas, dan berinteraksi di Guestbook.
   - *Kebutuhan:* Interaksi *delightful* (Maskot navbar, Glass Folders, Letter Portal, Polaroid Scrapbook, Live Guestbook dengan upload avatar).

---

## 4. Arsitektur Informasi & User Flow

### 4.1 Sitemap & Clean URL Routing
Menggunakan **Clean URL Routing** (Next.js App Router) agar ramah SEO dan mudah dibagikan:

- `/` — **Landing Page Utama** (7 Section berurutan: `#home`, `#about`, `#portal`, `#portfolio`, `#gallery`, `#contact`, `footer`)
- `/project/[slug]` — **Halaman Detail Proyek** (Hero mockup, deskripsi lengkap, Problem → Solution → Impact, Tech Stack pills, **Live Demo & GitHub URL**, galeri tangkapan layar, navigasi Next/Prev Project)
- `/projects` — **Arsip Lengkap Proyek** dengan filter kategori & pencarian cepat
- `/cv` *(atau Modal Drawer)* — **Interactive CV Previewer** (zoom + pagination + tombol Download PDF)

### 4.2 Alur Perjalanan Pengguna (User Journey)
1. **Hook (0–5 detik):** Pengunjung disambut 4-Layer Parallax Hero (`WELCOME TO MY PORTOFOLIO`) dengan maskot navbar melayang yang mengikuti section aktif.
2. **Trust & Delight (5–30 detik):** Masuk ke `#about` (Dark Mode `#030712`) — membaca bio, berinteraksi dengan *Portrait Easter Egg*, mengeksplorasi *Interactive Education & Experience Timeline*, dan mengklik **3D Frosted Glass Folders** (`Projects`, `Certificates`, `Awards`).
3. **Climax Transition (30–45 detik):** Pengunjung memilih salah satu huruf pada **PORTOFOLIO Letter-Portal**, lalu scroll menembus huruf tersebut hingga tema berubah mulus ke **Light Mode (`#F3F4F6` / `#FFFFFF`)**.
4. **Proof (45–90 detik):** Menjelajahi tab `Projects` / `Certificates` / `Awards`, membuka Lightbox sertifikat atau detail proyek (beserta Live Demo & GitHub), serta mengklik tumpukan **Polaroid Scrapbook Gallery**.
5. **Conversion & Community (90+ detik):** Menghubungi via Contact Form / Quick-Copy Email / Social Cards (`Find Me`), atau meninggalkan komentar + avatar di **Live Guestbook**.

---

## 5. Spesifikasi Fitur Fungsional (Functional Requirements)

Prioritas menggunakan metode **MoSCoW** (`Must`, `Should`, `Could`).

| ID | Fitur | Deskripsi Lengkap & Kriteria Penerimaan | Prioritas |
| :--- | :--- | :--- | :--- |
| **FR-01** | **Floating Pill Navbar + Mascot Indicator** | Navbar pill `fixed` di atas dengan 4–5 item (`Home`, `About`, `Portfolio`, `Contact`, plus status pill `Open for Work` ala Jiro). Maskot karakter lucu dengan mata berkedip duduk di atas pill aktif dan berpindah halus (`layoutId` spring). Tema navbar otomatis beradaptasi dari *dark frosted glass* (`#030712/40`) ke *light frosted glass* (`#FFFFFF/80`) saat melewati portal. | **Must** |
| **FR-02** | **4-Layer Sticky Scroll Parallax Hero** | Container `180svh–220vh` dengan `sticky top-0 h-[100svh]` berisi 4 layer SVG/WebP: (1) Langit & Bulan, (2) Puncak Gunung, (3) Teks Display `WELCOME TO MY PORTOFOLIO` yang muncul dari balik gunung, (4) Siluet Foreground & Pohon yang memudar mulus ke `#030712`. Wajib memakai GPU-accelerated `transform` saja (60fps) dan fallback statis untuk `prefers-reduced-motion`. | **Must** |
| **FR-03** | **About Profile + Portrait Easter Egg** | Layout 2 kolom (Dark Mode): Foto profil interaktif di kiri dengan **Easter Egg** saat hover/klik (misal: transisi ke mode *alter-ego* / ilustrasi kreatif dengan tooltip halus), serta greeting, bio, metrik singkat, dan 2 CTA (`View CV` & `View Projects`) bergaya **dual-span text-roll + arrow `-45deg`** (adopsi Jiro Jake). | **Must** |
| **FR-04** | **Interactive Education & Experience Timeline** | Dua daftar timeline bernomor dengan garis vertikal. Item aktif memiliki *glowing white halo* dan `opacity-100`; item lain `opacity-50` hingga diklik/di-hover. **Perbaikan Audit:** Judul institusi & peran wajib *wrapping* rapi (dilarang terpotong elipsis di tablet 862px) dan bebas elemen tombol kosong. | **Must** |
| **FR-05** | **3D Frosted Glass Folders (Projects, Certificates, Awards)** | 3 folder 3D bergaya macOS frosted glass dengan *mouse-reactive tilt* (`perspective(1400px)`). Hover memiringkan tutup depan (`-11deg`) & mengangkat preview card (`-34px`); klik membuka folder (`-24deg`, lift `-96px`, fan 4 kartu keluar). Dilengkapi tombol `...` (*Open Folder* / *Explore All*) yang menavigasi langsung ke tab yang sesuai di `#portfolio`. | **Must** |
| **FR-06** | **"PORTOFOLIO" Interactive Letter-Portal Transition** | Portal full-viewport dengan kata `PORTOFOLIO` sebagai `radiogroup` aksesibel (setiap huruf bisa diklik sebagai titik zoom, default huruf `R` atau `O`). Saat di-scroll, layar melakukan zoom menembus huruf terpilih dan mentransisikan latar belakang dari Dark `#030712` ke Light `#F3F4F6`/`#FFFFFF` dengan canvas kontur topografi. | **Must** |
| **FR-07** | **Tabbed Showcase: Projects, Certificates & Awards** | Tab pill dengan *active blue glow* (`#2C67ED`). **Perbaikan Audit:** Menggunakan **Responsive Grid** (1 kolom mobile, 2 kolom tablet, 3 kolom desktop) atau carousel dengan tombol navigasi Kiri/Kanan yang jelas agar tidak ada kartu terpotong di layar 862px. | **Must** |
| **FR-08** | **Project Detail Page (`/project/[slug]`)** | Halaman detail bertema gelap/terang konsisten dengan breadcrumb, gambar preview resolusi tinggi, deskripsi expandable, tech stack pills, **Problem–Solution–Result**, serta **tombol Live Demo & GitHub Repository** (memperbaiki kekurangan pada referensi). | **Must** |
| **FR-09** | **Fullscreen Lightbox Modal (Certificates & Awards)** | Klik pada kartu Certificate/Award membuka modal fullscreen berlatar gelap, mendukung zoom, keyboard `Esc` / `ArrowLeft` / `ArrowRight`, serta metadata nomor sertifikat & penerbit. | **Must** |
| **FR-10** | **Interactive Polaroid Scrapbook Gallery** | Tumpukan foto Polaroid miring yang interaktif (*deal-on-click*): menampilkan 3 foto awal, klik kartu akan mengeluarkan foto berikutnya hingga 9 foto (atau tombol *Shuffle / Reset Stack*). | **Should** |
| **FR-11** | **Live Guestbook dengan Upload Avatar** | Form `Tulis Komentar` (`Nama`, `Komentar`, upload foto profil opsional maks 2–5MB terkompresi WebP) + daftar komentar real-time dengan paginasi (*Load More*, 10 komentar/batch), timestamp relatif, proteksi spam (rate limit + sanitasi XSS). | **Must** |
| **FR-12** | **Contact Hub, Social Cards & Quick-Copy** | Layout bento terstruktur: Form `Hubungi Saya` (`Nama`, `Email`, `Pesan`, notifikasi toast modern), kartu `Find Me` (LinkedIn, GitHub, Instagram, TikTok) dengan efek *highlighter hover* ala *Contact Kestrel*, kartu `Event Activity` (clickable ke modal detail), dan tombol **1-Click Copy Email** (adopsi `magangyuk.id`). | **Must** |
| **FR-13** | **Interactive CV Previewer Modal** | Mengklik `View CV` membuka modal preview CV multi-halaman dengan kontrol zoom (`-`, `100%`, `+`) dan tombol `Download PDF` langsung (adopsi `magangyuk.id`), bukan sekadar melempar keluar ke Google Drive. | **Should** |
| **FR-14** | **Filterable Mini-FAQ Accordion** | Accordion ringkas sebelum Contact/Footer (filter: `Semua`, `Kolaborasi`, `Tech Stack`, `Ketersediaan`) untuk menjawab pertanyaan umum recruiter/klien. | **Could** |
| **FR-15** | **Editorial Footer** | Footer bersih dengan teks brand besar, link navigasi *text-roll*, tombol `Back to Top`, dan modal `Privacy Policy` / `Terms` yang aktif. | **Must** |

---

## 6. Sistem Desain & Spesifikasi Visual (Untuk Implementasi Figma)

### 6.1 Palet Warna (Color Tokens)
Menggabungkan atmosfer *Midnight Dark → Crisp Light* Eka Wahyu dengan aksen biru elektrik `#2C67ED` dan opsi aksen hangat opsional:

| Token | Hex / Value | Penggunaan |
| :--- | :--- | :--- |
| `bg-dark-primary` | `#030712` | Latar utama `#Home`, `#About`, `#Portal` (sebelum zoom) |
| `bg-dark-surface` | `#0F172A` / `rgba(36, 39, 48, 0.92)` | Kartu timeline, permukaan Glass Folder gelap |
| `bg-light-primary` | `#F3F4F6` | Latar utama `#Portfolio`, `#Gallery`, `#Contact` (setelah portal) |
| `bg-light-surface` | `#FFFFFF` | Kartu Project/Certificate/Award, Guestbook, Contact Form |
| `accent-primary` | `#2C67ED` | Tombol utama, active tab glow (`rgba(44,103,237,0.28)`), badge aktif |
| `accent-hover` | `#1D4ED8` | Hover state tombol utama |
| `accent-highlight` | `#FF5400` / `#38BDF8` | Aksen mikro opsional (dot availability, hover highlight, badge baru) |
| `text-dark-primary` | `#F8FAFC` | Teks utama di latar gelap |
| `text-dark-muted` | `#94A3B8` | Subteks, periode waktu, deskripsi sekunder di latar gelap |
| `text-light-primary` | `#0F172A` / `#141416` | Teks utama di latar terang |
| `text-light-muted` | `#52525B` | Deskripsi kartu & metadata di latar terang |
| `border-dark` | `rgba(255, 255, 255, 0.12)` | Garis tepi glassmorphic & kartu gelap |
| `border-light` | `rgba(228, 228, 231, 0.85)` | Garis tepi kartu terang (`zinc-200`) |

### 6.2 Sistem Tipografi
- **Display / Hero / Portal:** `Bricolage Grotesque` atau `Plus Jakarta Sans` (Weight `800–900`, uppercase/tight tracking `-0.03em`).
- **Heading Section:** `Plus Jakarta Sans` (Weight `700–800`, `32px–48px`, `leading-tight`).
- **Body & UI:** `Inter` / `Plus Jakarta Sans` (Weight `400–600`, `14px–16px`, `leading-relaxed`).
- **Mono / Badges / Metadata:** `JetBrains Mono` (Weight `500`, `12px–13px`, untuk nomor timeline, counter `01/06`, timestamp guestbook).

### 6.3 Standar Layout & Grid Figma
- **Desktop Frame:** `1440px` width, 12-column grid, margin `80px`, gutter `24px`, max content container `1280px`.
- **Tablet Frame:** `834px` width, 8-column grid, margin `32px`, gutter `20px` (memastikan nol clipping di layar 800–900px).
- **Mobile Frame:** `390px` width, 4-column grid, margin `20px`, gutter `16px`.
- **Radius Tokens:** Card `20px–24px`, Pill/Button `9999px`, Input `12px`, Glass Folder `22px`.

---

## 7. Arsitektur Teknis & Rekomendasi Tech Stack

### 7.1 Tech Stack Lengkap

| Kategori | Teknologi Rekomendasi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Core Framework** | **Next.js 15+ (App Router) + TypeScript** | Mendukung SSG/ISR untuk performa & SEO maksimal, clean URLs `/project/[slug]`, serta Server Actions untuk form kontak & guestbook tanpa backend terpisah. |
| **Styling** | **Tailwind CSS v4** + CSS Variables | Pengembangan cepat, konsisten dengan design tokens Figma, mudah mengatur 3D transform `.gf-root` Glass Folder. |
| **Animasi & Motion** | **Motion (Framer Motion)** + **GSAP ScrollTrigger** | Motion untuk micro-interactions (Mascot `layoutId`, Text-Roll, Modal, Polaroid stack); GSAP ScrollTrigger untuk *4-Layer Parallax Hero* dan *Letter-Portal Zoom* yang presisi. |
| **Smooth Scroll** | **Lenis** | Scroll inersia mulus yang tersinkronisasi dengan GSAP ScrollTrigger (otomatis nonaktif di mobile/reduced-motion untuk menjaga 60fps di iOS). |
| **Canvas / Topografi** | **Single Shared HTML5 Canvas / SVG Noise** | Mengganti 3 canvas berat pada referensi menjadi **1 canvas ringan** yang di-pause saat di luar viewport (`IntersectionObserver`) demi hemat baterai & CPU. |
| **Ikon & Toast** | **Lucide React** + **Sonner** | Mengganti SweetAlert2 (24.4 KB CSS) dengan **Sonner** yang jauh lebih ringan, modern, dan aksesibel untuk notifikasi copy/submit. |
| **Backend & Database** | **Supabase** (PostgreSQL + Storage + RLS) | Menyimpan komentar **Live Guestbook**, upload foto profil (dengan validasi MIME & ukuran), serta opsi menyimpan pesan kontak. |
| **Email Notification** | **Resend** (via Next.js Server Action) | Mengirim notifikasi instan ke email pemilik saat ada pesan dari form `Hubungi Saya`. |
| **Validasi & Keamanan** | **Zod** + **Upstash Ratelimit** (opsional) | Validasi skema input client/server, proteksi XSS, dan pencegahan spam pada Guestbook & Contact Form. |
| **Hosting & Observability** | **Vercel** + Vercel Analytics & Speed Insights | Deploy otomatis dari GitHub, Edge CDN global, monitoring Core Web Vitals real-time. |

### 7.2 Skema Database Supabase (Guestbook & Contact)

```sql
-- Tabel Guestbook Comments
CREATE TABLE guestbook_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name VARCHAR(60) NOT NULL,
  message TEXT NOT NULL CHECK (char_length(message) <= 500),
  avatar_url TEXT,
  is_pinned BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabel Contact Messages
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name VARCHAR(80) NOT NULL,
  sender_email VARCHAR(120) NOT NULL,
  message TEXT NOT NULL CHECK (char_length(message) <= 2000),
  status VARCHAR(20) DEFAULT 'unread',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 8. Kebutuhan Non-Fungsional (NFR)

1. **Performa & Optimasi Mobile (Perbaikan Utama dari Audit):**
   - Lighthouse Performance ≥ 90 (Desktop) & ≥ 85 (Mobile).
   - LCP < 2.2s, CLS < 0.05, INP < 150ms.
   - Semua gambar memakai `next/image` (format WebP/AVIF otomatis, lazy loading di luar *above-the-fold*).
   - Animasi canvas topografi berhenti otomatis saat section tidak terlihat di viewport.
2. **Responsivitas Tanpa Cacat:**
   - Nol *horizontal overflow* dan nol pemotongan kartu pada `390px`, `768px`, `862px`, `1280px`, dan `1440px`.
3. **Aksesibilitas (WCAG 2.1 AA):**
   - Letter-Portal mempertahankan struktur `role="radiogroup"` dan navigasi keyboard (`ArrowLeft`/`ArrowRight`/`Enter`).
   - Glass Folder dapat dibuka menggunakan tombol `Enter`/`Space`.
   - Dukungan penuh `@media (prefers-reduced-motion: reduce)`.
4. **SEO & OpenGraph:**
   - Metadata dinamis per halaman proyek (`/project/[slug]`), sitemap otomatis (`sitemap.ts`), `robots.ts`, dan JSON-LD `Person` schema.
5. **Keamanan:**
   - Row Level Security (RLS) aktif pada Supabase: `SELECT` publik untuk `guestbook_comments`, `INSERT` tervalidasi via Server Action, `SELECT` privat khusus admin untuk `contact_messages`.

---

## 9. Roadmap Implementasi

| Fase | Durasi | Output Utama |
| :--- | :--- | :--- |
| **Fase 1: UI/UX Design di Figma** | Hari 1–3 | Design Tokens (Dark & Light), Component Library (Pill Navbar + Mascot, 3D Glass Folder, Project Card, Polaroid, Guestbook), dan Full High-Fidelity Desktop & Mobile Screens di Figma. |
| **Fase 2: Project Setup & Core Architecture** | Hari 4–6 | Setup Next.js + TypeScript + Tailwind v4 + Motion + GSAP + Lenis + Supabase schema + struktur data konten (`src/data/*`). |
| **Fase 3: Dark Story & Portal Experience** | Hari 7–11 | Implementasi Parallax Hero 4-Layer, Floating Mascot Navbar, About + Easter Egg, Interactive Timeline, 3D Glass Folders, dan Letter-Portal Transition. |
| **Fase 4: Light Showcase, Detail & Community** | Hari 12–16 | Tabbed Projects/Certificates/Awards, `/project/[slug]` dengan Live Demo & GitHub, Lightbox, Polaroid Scrapbook, CV Previewer, Contact Hub, dan Live Supabase Guestbook. |
| **Fase 5: QA, Optimasi Mobile & Launch** | Hari 17–20 | Uji lintas perangkat (`390px`, `862px`, `1440px`), audit Lighthouse & aksesibilitas, uji spam/RLS Supabase, deploy production ke Vercel. |

---

## 10. Kriteria Keberhasilan (KPI & Acceptance)

- **Zero Audit Defects:** 0 kartu terpotong di layar tablet, 0 judul terpotong elipsis, 100% proyek punya minimal 1 link aksi (Live Demo / Repo / Case Study), dan 60fps di perangkat modern.
- **Engagement:** Pengunjung berinteraksi dengan minimal 3 elemen kreatif (Glass Folder, Letter-Portal, Polaroid, atau Guestbook).
- **Konversi:** Rata-rata waktu kunjungan > 2 menit dan konversi klik Contact/CV ≥ 8%.
