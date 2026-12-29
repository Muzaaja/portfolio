# UI Libraries & Design System Auto-Restyle Rules

Seluruh komponen eksternal yang diambil atau diadaptasi dari registry publik (`@react-bits`, `@aceternity`, `@motion-primitives`, `@magicui`) maupun referensi desain WAJIB langsung direstyling ke token **Option B — Nocturnal Nature Dark Mode (Matte Evergreen & Misty Alpine)** di `docs/DESIGN_SYSTEM_PROMPT.md`.

## 1. Strict Token & Accessibility Guardrails
- **Canvas & Surface:** `#111C16` (`--bg-pine-canvas`), `#14211A` (`--bg-pine-mist`), `#1B2C24` (`--bg-pine-card`), `rgba(27, 44, 36, 0.78)` (`--bg-alpine-glass`).
- **Accents:** `#A7D796` (`--accent-sage`, teks `#0F1A14`), `#8EC67B` (`--accent-sage-hover`), `#67B7C4` (`--accent-lake`), `#22362C` (`--accent-soft`).
- **Text & Border:** `#F2F5F0` (`--text-primary`), `#A5B8AE` (`--text-muted`), `#2E463B` (`--border-pine`), `#FB7185` (`--status-error`).
- **Typography:** `Bricolage Grotesque` (Display 700/800), `Plus Jakarta Sans` (Body 400–700), `JetBrains Mono` (Mono 500/700).
- **Larangan Keras:** Dilarang menyisakan `#000000` murni, flashbang `#FFFFFF` light mode, gradien ungu-biru SaaS generik, emoji sebagai ikon UI (wajib `lucide-react` / SVG), atau input form *placeholder-only* tanpa `<label htmlFor>`.
- **Motion & A11y:** Global easing `cubic-bezier(0.16, 1, 0.3, 1)`, spring `{ stiffness: 320, damping: 26 }`, tap target >= `44×44px`, nonaktifkan hover/tilt/cursor-follow pada `(pointer: coarse)`, dan hormati `prefers-reduced-motion: reduce`.

## 2. Registry & Tool Priority Mapping
- **Figma MCP:** Referensi layout, proporsi frame, dan struktur dari `https://www.figma.com/design/j1Z3uQKmwD45jPZmgAbdKE` (fallback ke `docs/DESIGN_SYSTEM_PROMPT.md` jika token belum aktif).
- **`@react-bits`:** Efek kreatif GSAP/Motion/WebGL — `split-text` (Hero entrance), `tilted-card` (Project cards <= 6° desktop-only), `magnet` (Hero & Footer CTA desktop-only), `spotlight-card` (Project cards radial sage spotlight), `aurora` / atmospheric haze.
- **`@aceternity`:** Efek *showpiece* — `svg-mask-effect` (feathered radial mask *Portrait Alter-Ego* di `#About`), `compare` (Before–After Draggable Slider di `/project/[slug]`), `3d-card` (depth card interaction).
- **`@motion-primitives`:** Mikro-interaksi editorial yang tenang & taktil — `text-roll` (dual-span vertical text-roll pada CTA), `scroll-progress` (bar `#A7D796` di tepi atas layar), `animated-background` (sliding pill indicator pada tabs & navbar), `morphing-dialog` (modal CV, Lightbox, Legal dengan Lenis scroll lock).
- **`@magicui`:** Komponen utilitas bersih — `scroll-based-velocity` (marquee footer responsif kecepatan scroll), `blur-fade` (stagger reveal ringan).
- **`21st-dev-magic`:** Referensi komponen *bespoke* jika API key sudah aktif; jika belum, lanjut dengan registry publik + implementasi kustom tanpa memblokir eksekusi.
