# MASTER PROMPT ANTIGRAVITY: INTERACTIVE 4-LAYER COASTAL SUNRISE PARALLAX HERO SECTION

Rombak total komponen Hero Section (`src/components/HeroSection.tsx`) menjadi **Interactive Multi-Layer Parallax Coastal Sunrise Portal** menggunakan 4 file aset terpisah di `public/images/hero/`, dengan tetap menjaga harmoni warna *Matte Evergreen* (`#111C16`) dan `DESIGN_SYSTEM_PROMPT.md`.

## 1. ASET LAYER (`public/images/hero/`)
Pastikan seluruh gambar diposisikan `absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none` dengan `will-change-transform`:
1. `layer-1-bg-sunrise-ocean.jpg` (**Layer 1 — Background, `z-0`**): Langit fajar gelap, matahari terbit di tengah cakrawala, laut luas, ombak bergulung, dan pantai berpasir gelap.
2. **Hero Typography Layer (`z-10`)**: Terselip di antara laut/matahari (Layer 1) dan karakter/tebing depan (Layer 2–4) agar menghasilkan kedalaman 3D sinematik.
3. `layer-2-mid-subject-ledge.png` (**Layer 2 — Midground Subject & Bottom Cliff, `z-20`**): Karakter duduk di tengah beserta bibir tebing berbatu dan berumput di bagian bawah (PNG transparan).
4. `layer-3-fg-left-cliff.png` (**Layer 3 — Foreground Left Cliff, `z-30`**): Tebing karang dan dahan pohon sisi kiri (PNG transparan).
5. `layer-4-fg-right-cliff.png` (**Layer 4 — Foreground Right Cliff, `z-30`**): Tebing karang dan pohon pandan laut sisi kanan (PNG transparan).

*(Catatan: `reference/hero-composite-preview.jpg` disediakan di dalam arsip ini hanya sebagai panduan visual hasil gabungan akhir.)*

## 2. TIPOGRAFI & CLEAN MINIMALIST HERO
- **Hapus Semua Teks Pengganggu di Hero:** Tidak ada deskripsi paragraf panjang, badge status, atau tombol CTA bertumpuk di atas pemandangan.
- **Hanya Teks Utama di Tengah Atas (`z-10`):**
  - Baris 1 (Kecil, uppercase, tracking lebar): `WELCOME TO MY` (`Plus Jakarta Sans` atau `JetBrains Mono`, `13px–16px`, tracking `0.35em`, warna `#F2F5F0` opasitas `88%`).
  - Baris 2 (Monumental, di bawahnya): `PORTFOLIO` (`Bricolage Grotesque` ExtraBold/800, `clamp(3.2rem, 9vw, 8.2rem)`, line-height `0.95`, warna `#F2F5F0`, `drop-shadow` lembut gelap `0 12px 32px rgba(17, 28, 22, 0.55)`).
  - Posisi vertikal: Di area langit gelap tepat di atas matahari terbit (sekitar `top-[22%]` hingga `top-[28%]`), sehingga matahari & karakter di bawahnya tidak tertutup teks.
- **Floating Frameless Navbar (`z-50`):** Pertahankan navbar frameless dengan efek glowing underline & maskot hantu melayang tetap di paling atas.

## 3. INTERAKSI PARALLAX GANDA (SCROLL SPLIT-OPEN + MOUSE DEPTH)
Bungkus hero dengan wrapper `relative w-full h-[165vh] bg-[#111C16]` dan sticky stage `sticky top-0 h-[100svh] w-full overflow-hidden`:

### A. Scroll-Driven Parallax (GSAP `ScrollTrigger` dengan `scrub: 1.1`)
Saat pengguna men-scroll dari `top top` sampai `bottom top`:
- **Layer 1 (`bg-sunrise-ocean`):** Bergerak paling lambat dan sedikit mendekat — `yPercent: 0 -> 10`, `scale: 1.02 -> 1.10`.
- **Hero Typography (`WELCOME TO MY PORTFOLIO`):** Meluncur turun pelan ke belakang cakrawala dan memudar lembut — `yPercent: 0 -> 45`, `opacity: 1 -> 0.15`, `scale: 1 -> 0.94`.
- **Layer 2 (`mid-subject-ledge`):** Sedikit terangkat/mendekat seperti kamera maju ke arah laut — `yPercent: 0 -> 6`, `scale: 1.02 -> 1.12`.
- **Layer 3 (`fg-left-cliff` — PECAH KE KIRI):** Terbelah lebar keluar ke kiri layar seperti tirai alami — `xPercent: 0 -> -28`, `yPercent: 0 -> 6`, `scale: 1.04 -> 1.16`.
- **Layer 4 (`fg-right-cliff` — PECAH KE KANAN):** Terbelah lebar keluar ke kanan layar — `xPercent: 0 -> 28`, `yPercent: 0 -> 6`, `scale: 1.04 -> 1.16`.

### B. Interactive Mouse-Move Depth (Desktop `pointer: fine` Only)
Tambahkan parallax kursor halus menggunakan `gsap.quickTo` (durasi `0.8s`, ease `power3.out`) pada wrapper masing-masing layer agar tidak bentrok dengan transform scroll:
- Layer 1 (Background): geser maksimal `±8px` (X) dan `±5px` (Y) berlawanan arah kursor.
- Hero Typography: geser maksimal `±14px` (X) dan `±8px` (Y).
- Layer 2 (Subject & Cliff Ledge): geser maksimal `±18px` (X) dan `±10px` (Y).
- Layer 3 & 4 (Left/Right Foreground Cliffs): geser maksimal `±32px` (X) dan `±16px` (Y) untuk efek kedalaman 3D yang hidup saat kursor digerakkan.

## 4. SEAMLESS TRANSITION KE SECTION BERIKUTNYA (`#111C16`)
- Tambahkan gradien vignette lembut di dasar stage (`z-40`, `pointer-events-none`):
  `bg-gradient-to-t from-[#111C16] via-[#111C16]/45 to-transparent h-[22vh] bottom-0` agar tepi bawah tebing berbatu menyatu mulus tanpa garis potong tajam dengan latar *Matte Evergreen* (`#111C16`) section berikutnya.
- Tambahkan sedikit gradien gelap tipis di tepi atas (`h-28 top-0 bg-gradient-to-b from-[#111C16]/60 to-transparent`) agar teks navbar frameless selalu terbaca tajam.
- **Anti-Edge-Gap Safety:** Berikan skala awal minimal `scale-[1.05]` pada semua layer gambar agar tidak pernah muncul celah kosong di pinggir layar saat mouse parallax bergerak.

## 5. PERFORMA, RESPONSIVE & AKSESIBILITAS
- Gunakan `gsap.context()` di dalam `useEffect` dengan cleanup `ctx.revert()` agar aman dari *memory leak* di Next.js App Router.
- Pada perangkat layar sentuh / mobile (`max-width: 767px` atau `pointer: coarse`):
  - Matikan mouse parallax.
  - Kurangi amplitudo pecah kiri-kanan menjadi `±14%` agar bingkai tebing tetap proporsional di rasio layar potret (`object-[50%_55%]`).
- Pada `prefers-reduced-motion: reduce`: tampilkan komposisi statis seluruh 4 layer tanpa gerak scroll maupun kursor.
- Gunakan `priority` dan `loading="eager"` pada keempat gambar Hero agar LCP cepat dan tidak berkedip saat halaman dibuka.
- Setelah implementasi selesai, verifikasi tidak ada error TypeScript maupun build dengan `npm run build`.
