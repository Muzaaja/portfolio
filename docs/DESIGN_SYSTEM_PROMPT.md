# Design System Specification — Interactive Portfolio Website
**Theme Name:** Nocturnal Nature Dark Mode (*Option B: Matte Evergreen & Misty Alpine + Rich Nature Photography*)  
**Brand / Owner:** Muhammad Zaidan Rahman (`ZAIDAN™`) — Software Engineering Student (UPI), Technical Coordinator, Full-Stack Web & UI/UX  
**Reference Figma:** `https://www.figma.com/design/j1Z3uQKmwD45jPZmgAbdKE`  
**Stack Target:** Next.js 15 (App Router) + Tailwind CSS v4 + Motion (Framer Motion) + GSAP ScrollTrigger + Lucide React

---

## 1. Visual Direction & Brand Personality

### Core Aesthetic Pillars
1. **Grounded Matte Evergreen (Never Harsh `#000000`):** Menggunakan dasar hijau pinus gelap matte (`#111C16`) dan kabut hutan malam (`#14211A`) agar terasa sejuk, organik, dan nyaman dipandang dalam sesi baca panjang.
2. **Rich Atmospheric Nature Photography:** Mengintegrasikan fotografi alam & fenomena alam beresolusi tinggi (*misty pine mountains, twilight glacial lakes, blue-hour coastlines, mossy waterfalls, sage aurora borealis*) yang selalu dilapisi *matte-pine luminance scrim* agar kontras teks tetap tajam (`>= 4.5:1`).
3. **Tactile Alpine Glassmorphism:** Permukaan kartu kaca buram hijau-teal gelap (`rgba(27, 44, 36, 0.78)` + `backdrop-filter: blur(16px)`) dengan garis tepi tipis (`1px solid #2E463B`) dan interaksi fisik (3D Frosted Glass Folders, Polaroid stack, dual-span text-roll buttons).
4. **Editorial Calm + Playful Delight:** Menggabungkan ketenangan tipografi editorial (`Bricolage Grotesque` + `Plus Jakarta Sans` + `JetBrains Mono`) dengan kejutan interaktif (*Ghost Mascot Navbar*, *Portrait Alter-Ego Easter Egg*, *`PORTOFOLIO` Letter-Portal*).

### Explicit Anti-Patterns (Strict Guardrails)
- **JANGAN** membuat tampilan seperti terminal hacker Matrix (`#00FF00` di atas `#000000`) atau landing page SaaS ungu-pink generik.
- **JANGAN** menciptakan kontras flashbang (berpindah mendadak dari dark mode ke putih terang `#FFFFFF`).
- **JANGAN** menaruh teks langsung di atas foto alam tanpa gradient scrim gelap.
- **JANGAN** menggunakan emoji sebagai ikon UI (wajib menggunakan ikon SVG vektor / `lucide-react`).
- **JANGAN** membuat input form *placeholder-only* tanpa `<label>` permanen di atasnya.

---

## 2. Color System (Three-Layer Token Architecture)

### 2.1 Primitive & Semantic Color Tokens (WCAG 2.1 AA Verified)

| CSS Variable | Semantic Role | Hex / RGBA | Contrast Ratio | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-pine-canvas` | `surface/canvas-primary` | `#111C16` | Base | Canvas utama (`#Home`, `#About`, `Footer`, `/project/[slug]`) |
| `--bg-pine-mist` | `surface/canvas-secondary` | `#14211A` | Base | Canvas showcase (`#Portfolio`, `#Gallery`, `#FAQ`, `#Contact`, `/projects`, Modal body) |
| `--bg-pine-card` | `surface/card` | `#1B2C24` | Elevated | Permukaan kartu (Timeline, Project Card, Credential, FAQ, Contact, Guestbook, Polaroid frame) |
| `--bg-alpine-glass` | `surface/glass` | `rgba(27, 44, 36, 0.78)` | + `blur(16px)` | Floating Pill Navbar, badge di atas foto, overlay Hero/Detail |
| `--accent-sage` | `brand/primary` | `#A7D796` | `11.2:1` (vs `#0F1A14`) | Primary CTA fill, active nav pill, active tab, active portal letter `R`, live dot |
| `--accent-sage-hover` | `brand/primary-hover` | `#8EC67B` | `9.8:1` (vs `#0F1A14`) | Hover fill tombol utama |
| `--on-sage` | `text/on-accent` | `#0F1A14` | `11.2:1` (on `#A7D796`) | Warna teks & ikon di atas tombol/pill hijau sage |
| `--accent-lake` | `brand/secondary` | `#67B7C4` | `8.1:1` (on `#111C16`) | Aksen biru danau alpin: kicker mono, role subtitle, social card biru, portal rim |
| `--accent-soft` | `surface/pill-soft` | `#22362C` | — | Background pill badge, inactive timeline node, avatar fallback |
| `--text-primary` | `text/primary` | `#F2F5F0` | `15.8:1` (on `#111C16`) | Warm editorial cream-white untuk seluruh heading & teks utama |
| `--text-muted` | `text/secondary` | `#A5B8AE` | `8.2:1` (on `#111C16`) | Misty sage untuk paragraf deskripsi, periode waktu, metadata |
| `--text-placeholder` | `text/placeholder` | `#6E867B` | — | Placeholder input form & timestamp sekunder |
| `--border-pine` | `border/subtle` | `#2E463B` | — | Garis tepi 1px seluruh kartu, input, divider, dan navbar |
| `--border-lake-soft` | `border/lake-tint` | `rgba(103, 183, 196, 0.30)` | — | Border lembut pada social tile & kartu aksen biru |
| `--status-error` | `status/error` | `#FB7185` (`rose-400`) | `7.1:1` | Pesan validasi inline error pada formulir |

### 2.2 Nature Gradient Presets (Project Headers & Frosted Flaps)
- **Emerald Forest:** `linear-gradient(135deg, #16382ECC 0%, #2D6A5F88 100%)`
- **Glacial Lake:** `linear-gradient(135deg, #1B3A4BCC 0%, #3B7A8C88 100%)`
- **Mossy Pine:** `linear-gradient(135deg, #1C3329CC 0%, #4A7C5988 100%)`
- **Frosted Folder Flap:** `linear-gradient(180deg, rgba(37, 61, 52, 0.85) 0%, rgba(20, 36, 29, 0.96) 100%)`

---

## 3. Typography System

### Font Families (`display: swap`)
1. **Display / Headings:** `Bricolage Grotesque` (Weights: `700 Bold`, `800 ExtraBold`) — karakter geometris organik dengan kesan editorial modern.
2. **Body / UI:** `Plus Jakarta Sans` (Weights: `400 Regular`, `500 Medium`, `600 SemiBold`, `700 Bold`) — sangat bersih dan nyaman dibaca di layar gelap.
3. **Mono / Metadata / Kickers:** `JetBrains Mono` (Weights: `500 Medium`, `700 Bold`) — untuk nomor timeline (`01`), counter (`01 / 06`), tech badges, kicker uppercase, dan timestamp.

### Modular Type Scale

| Token Role | Font | Weight | Desktop | Mobile | Line Height | Letter Spacing |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `Display / Hero` | Bricolage Grotesque | 800 | `96px` | `48px` | `0.92` | `-0.03em` |
| `Display / Portal` | Bricolage Grotesque | 800 | `72px–82px` | `30px` | `1.00` | `-0.02em` |
| `Heading / H1` | Bricolage Grotesque | 800 | `48px–56px` | `30px–36px` | `1.08` | `-0.02em` |
| `Heading / H2` | Bricolage Grotesque | 700–800 | `28px–36px` | `24px` | `1.15` | `-0.01em` |
| `Heading / H3` | Bricolage Grotesque | 700 | `20px–22px` | `18px` | `1.25` | `-0.005em` |
| `Body / Large` | Plus Jakarta Sans | 400 | `18px` | `15px` | `1.65` | `0` |
| `Body / Regular` | Plus Jakarta Sans | 400 | `14px–16px` | `14px` | `1.55` | `0` |
| `UI / Button` | Plus Jakarta Sans | 600–700 | `14px` | `14px` | `1.00` | `0` |
| `Mono / Kicker` | JetBrains Mono | 700 | `11px–12px` | `10px` | `1.20` | `+0.18em` (UPPERCASE) |
| `Mono / Badge` | JetBrains Mono | 500 | `11px` | `10px–11px` | `1.20` | `+0.02em` |

---

## 4. Layout Grid, Spacing, Radius & Elevation

### Breakpoints & Containers
- **Max Content Container:** `1280px` (`max-w-7xl mx-auto`)
- **Horizontal Padding:** Mobile (`390px`) = `20px` (`px-5`), Tablet (`834px`) = `32px` (`px-8`), Desktop (`1440px`) = `64px–80px` (`px-16` / `px-20`).
- **Grid Columns:**
  - Projects & Credentials Showcase: `1 col` (mobile) → `2 cols` (tablet `768px–1279px`, **zero horizontal clipping**) → `3 cols` (desktop `>= 1280px`).
  - About Section: `12-col` split (`5 cols` Portrait Easter Egg + `7 cols` Bio/KPI/Skills).
  - Timelines & Contact/Guestbook: `1 col` (mobile) → `2 cols` (`lg:grid-cols-2`).
- **Overflow Rule:** Gunakan `overflow-x: clip` pada `body` (dilarang `overflow-x: hidden` pada ancestor elemen `position: sticky`).

### Spacing Scale (`4px` Base Unit)
`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `48px`, `64px`, `80px`, `96px`.  
Jarak vertikal antar section utama: `64px–80px` (`py-16` hingga `py-20`).

### Border Radius Hierarchy
- **Inputs & Small Thumbnails:** `12px` (`rounded-xl`)
- **Medium Containers & Polaroids:** `16px` (`rounded-2xl`)
- **Primary Cards & Glass Folders:** `22px–24px` (`rounded-[22px]` / `rounded-[24px]`)
- **Hero Portrait & Case Study Mockup:** `28px` (`rounded-[28px]`)
- **Buttons, Nav Pills, Badges, Filter Chips:** `9999px` (`rounded-full`)

### Elevation & Glow Tokens
- **Soft Card Hover:** `0 18px 40px rgba(0, 0, 0, 0.30)`
- **Navbar Floating Glass:** `0 12px 36px rgba(0, 0, 0, 0.35)` + `backdrop-filter: blur(20px)`
- **Sage Active Glow (Primary CTA / Active Tab / Portal):** `0 8px 24px rgba(167, 215, 150, 0.28)` (Portal: `0 0 40px rgba(167, 215, 150, 0.45)`)
- **Polaroid Shadow:** `0 16px 32px rgba(0, 0, 0, 0.32)`

---

## 5. Nature Photography & Luminance Scrim Rules

Setiap foto alam wajib ditempatkan melalui pola `<NatureBackdrop />` dengan *gradient scrim* berbasis `#111C16`:
1. **Hero (`hero-alpine-lake.png`):** Pegunungan pinus berkabut + danau alpin senja → scrim `from-[#111C16]/72 via-[#111C16]/42 to-[#111C16]`.
2. **Letter-Portal (`portal-aurora-coast.png`):** Fenomena Aurora Borealis hijau-sage di atas pantai pinus → scrim `from-[#111C16] via-[#111C16]/52 to-[#14211A]`.
3. **Polaroid Gallery (6 foto):** *Alpine Mist Peak*, *Twilight Coastline*, *Mossy Pine Falls*, *Starry Aurora Lake*, *Glacial Valley Dusk*, *Aurora Pine Shore* dalam frame `#1B2C24` berbingkai `#2E463B`.
4. **Project Cards & Detail Mockup:** Foto alam sebagai atmosfer latar yang dipadukan dengan color-wash gradient proyek (`80%` → `55%` opacity) + panel kaca `#111C16/75`.

---

## 6. Component Specifications & Interactive States

### 6.1 `Button` (4 Variants)
- **Min Tap Target:** `min-h-[44px]`, `px-6 py-2.5`, `rounded-full`.
- **Variants:**
  - `Primary`: Fill `#A7D796`, text `#0F1A14`, hover `#8EC67B` + sage glow.
  - `Secondary`: Fill `#1B2C24/90`, border `#2E463B`, text `#F2F5F0`, hover border `#A7D796/60`.
  - `Outline`: Fill `#14211A`, border `#2E463B`, hover border `#67B7C4/70`.
  - `Ghost`: Transparent, text `#A7D796`, hover bg `#22362C/60`.
- **Signature Micro-Interaction:** Hover lift `-2px`, active press `scale(0.96)`, **dual-span vertical text-roll**, dan ikon panah `ArrowUpRight` bergeser `+2px / -2px`.

### 6.2 `FloatingMascotNavbar`
- **Desktop:** Fixed centered pill bar (`#1B2C24/82`, `backdrop-blur-xl`, border `#2E463B`). Active link memiliki pill `#A7D796` (`layoutId="nav-active-pill"`) dan **Ghost Mascot SVG** (`#F2F5F0` dengan pipi `#A7D796`) duduk tepat di atas tab aktif (`layoutId="nav-mascot"`, spring `stiffness: 320, damping: 26`).
- **Mobile (`< 768px`):** Compact pill bar (`GhostMascot + ZAIDAN` di kiri, tombol `Menu ☰` `40×40px` di kanan) membuka dropdown drawer `#14211A/95`.

### 6.3 `GlassFolder` (3D Frosted Archive Folder)
- **Structure:** Back tab (`#253C31`) + Back plate (`#14211A`) + 3 peeking preview cards + Frosted Glass Front Flap (`perspective: 1400px`, `transform-origin: bottom center`).
- **States:**
  - `Default (Closed)`: Kartu mengintip tipis (`-6deg`, `1deg`, `+6deg`).
  - `Hover`: Front flap miring ke depan `rotateX(-13deg)`.
  - `Open (Clicked / Enter)`: Front flap `rotateX(-25deg)`, 3 kartu terangkat keluar & mengipas (`-13deg`, `0deg`, `+13deg`, `translateY(-36px..-48px)`).
  - `More Menu (•••)`: Popover `#111C16/95` berisi `Open/Close Folder` dan `Explore All` (scroll & aktifkan tab terkait).

### 6.4 `LetterPortal` (`PORTOFOLIO` Radio Group)
- 10 huruf `P-O-R-T-O-F-O-L-I-O` sebagai `role="radiogroup"` aksesibel (default `R`).
- **Inactive Letter:** `#1B2C24/72`, border `#2E463B`, text `#F2F5F0/85`.
- **Active Aperture Letter:** `scale-110`, fill `#A7D796`, border `2px #67B7C4`, text `#0F1A14`, glow `40px`.

### 6.5 `InputField` & Forms (`ContactHub` + `GuestbookPanel`)
- **Mandatory Accessibility Rule:** Setiap input WAJIB memiliki `<label htmlFor>` permanen di atas field (`12px SemiBold #F2F5F0`).
- **States:**
  - `Default`: Fill `#14211A`, border `1px #2E463B`, min-height `44–46px`, radius `12px`.
  - `Focus`: Border `#A7D796`, outline clean.
  - `Error`: Pesan inline `#FB7185` tepat di bawah field bermasalah.
  - `Loading`: Tombol submit disabled dengan label `"Mengirim..."`.
  - `Success`: Toast Sonner dark (`#1B2C24`, border `#2E463B`) + reset form / optimistic prepend komentar.

### 6.6 `Modal` (CV Previewer, Certificate Lightbox, Legal Policy)
- Backdrop `#08100C/85` + `backdrop-blur-md`, container `#14211A`, border `#2E463B`, radius `24px`, tombol tutup `40×40px` fill `#A7D796`, mendukung tombol `Escape` dan scroll lock.

---

## 7. Motion & Accessibility Contract
- **Global Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (durasi `300ms–520ms`).
- **Scroll Engines:**
  - `GSAP ScrollTrigger`: Scrubbed 4-layer parallax Hero (GPU `transform` & `opacity` only).
  - `Motion (Framer Motion)`: Spring `layoutId` pada Navbar + Mascot, drawer transitions.
  - `Lenis`: Aktif **hanya** pada perangkat desktop `(pointer: fine)` dan otomatis nonaktif di touch/iOS.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Menonaktifkan seluruh parallax, animasi berulang, dan memadatkan durasi transisi ke `0.01ms`.
- **Keyboard & Focus:** Seluruh tombol/tautan memiliki `focus-visible:outline-2 focus-visible:outline-[#A7D796]` dan minimal `44×44px` tap target.
