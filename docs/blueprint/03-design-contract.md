# 03 — Design & Experience Contract (Track A: UI-Heavy)

**Figma Single Source of Truth:** [Portofolio Interaktif Modern (Eka Wahyu Edition)](https://www.figma.com/design/j1Z3uQKmwD45jPZmgAbdKE)  
- Page 1: `01 · Foundations & Components`
- Page 2: `02 · Desktop Landing (1440px)`
- Page 3: `03 · Project Detail (/project/[slug])`
- Page 4: `04 · Projects Archive & Modals`
- Page 5: `05 · Responsive (Mobile 390px & Tablet 834px)`

---

## 1. Aesthetic Direction & Anti-Pattern Guardrails

### Visual Personality (Option B Locked: Matte Evergreen & Misty Alpine + Rich Nature Photography)
- **Grounded Organic Nature** (rich matte evergreen pine `#111C16` & `#1B2C24`—never harsh `#000000`—paired with soft sage-moss `#A7D796`, alpine lake slate-blue `#67B7C4`, and warm editorial cream `#F2F5F0`)
- **Immersive Photographic Nature** (high-resolution, moody photography of **misty pine mountains, twilight coastlines, aurora skies, ocean waves, and forest trails** woven intentionally into the Hero, Portal aperture, Polaroid Scrapbook, and frosted glass card backdrops—always paired with calibrated dark scrims so text contrast stays >= 4.5:1)
- **Tactile Alpine Glass** (frosted dark-teal glass cards `rgba(27, 44, 36, 0.78)` with `backdrop-filter: blur(16px)` and 1px pine hairline borders, 3D glass folders, fanned Polaroids)
- **Editorial Calm** (`Bricolage Grotesque` display headlines paired with `Plus Jakarta Sans` body and `JetBrains Mono` metadata)

### Explicit Anti-Patterns ("Do NOT Look Like...")
1. **Do NOT look like a neon hacker Matrix terminal** (`#00FF00` on `#000000`) or an overly bright daytime travel blog.
2. **Do NOT place raw text directly over busy nature photos without a dark vignette/scrim** (`>= 4.5:1` contrast required), and never clip cards at `834px` or use placeholder-only forms (`WCAG 3.3.2`).

---

## 2. Design Tokens (Synced 1:1 with Figma Variables — Option B: Matte Evergreen & Misty Alpine)

### 2.1 Semantic Color Tokens (WCAG AA Verified >= 4.5:1)

| CSS Variable | Figma Semantic Token | Primitive Hex | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-pine-canvas` | `surface/dark-canvas` | `#111C16` | Matte Evergreen Pine: `#Home`, `#About`, `Footer`, `/project/[slug]` |
| `--bg-pine-mist` | `surface/light-canvas` | `#14211A` | Deep Alpine Mist Canvas: `#Portfolio`, `#Gallery`, `#FAQ`, `#Contact`, `/projects` |
| `--bg-pine-card` | `surface/dark-card` / `light-card` | `#1B2C24` | Matte Pine-Slate Card: Timeline cards, Project/Credential/FAQ/Contact/Guestbook cards |
| `--bg-alpine-glass` | `surface/alpine-glass` | `rgba(27, 44, 36, 0.78)` | Frosted dark-teal glass over atmospheric nature photography (`backdrop-blur-md`) |
| `--accent-sage` | `brand/primary` | `#A7D796` | Soft Sage-Moss: Primary CTAs, active nav pill, active tab, portal highlight (`#0F1A14` text on sage = `11.2:1`) |
| `--accent-sage-hover` | `brand/primary-hover` | `#8EC67B` | Sage-Moss hover fill |
| `--accent-lake` | `accent/highlight` | `#67B7C4` | Alpine Lake / Coastal Mist Blue: Secondary nature accent, kickers, lake-gradient cards (`8.1:1` on `#111C16`) |
| `--accent-soft` | `brand/soft` | `#22362C` | Soft Pine pill background for tech badges & live counters |
| `--text-primary` | `text/on-dark` | `#F2F5F0` | Warm Editorial Cream-White primary headings & copy (`15.8:1` on `#111C16`) |
| `--text-muted` | `text/on-dark-muted` | `#A5B8AE` | Misty Sage secondary copy & dates (`8.2:1` WCAG AA contrast) |
| `--border-pine` | `border/light` | `#2E463B` | Crisp 1px Matte Pine hairline borders |

### 2.2 Nature Photography & Natural Phenomena Placement Map
| Section | Visual Subject (Moody Dark-Mode Photography) | Luminance Scrim Rule |
| :--- | :--- | :--- |
| **`01 / Hero`** | Misty twilight pine mountain ridges & dusk lake reflection | Vertical vignette `rgba(17,28,22,0.45)` → `#111C16` at bottom |
| **`02 / About & Folders`** | Subtle misty forest canopy backdrop + nature-framed Easter Egg portrait | Soft `rgba(17,28,22,0.82)` atmospheric overlay |
| **`03 / Letter-Portal`** | Dramatic natural phenomenon (twilight aurora / ocean wave mist / mountain peak) visible **through** the active letter `R` aperture | Dark matte mask `#111C16` outside portal, luminous photo inside |
| **`04 / Portfolio Showcase`** | Nature-framed project headers + subtle botanical/coastal ambient banner | Frosted card surface `rgba(27,44,36,0.88)` |
| **`05 / Polaroid Gallery`** | 6–9 real photographic nature & event shots (mountain sunrise, twilight beach, misty pine trail, starry night, waterfall) | Crisp matte frame `#1B2C24` with caption below photo |
| **`06 / Contact & Footer`** | Calm twilight ocean coast / alpine horizon under frosted glass Contact & Guestbook cards | `rgba(17,28,22,0.75)` gradient scrim + `backdrop-blur` |

### 2.3 Typography Scale (Google Fonts via `next/font/google`)

| Role | Font Family | Weight | Desktop Size | Mobile Size | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Display / Hero` | `Bricolage Grotesque` | 800 | `96px` | `40px` | `0.92` | `-0.03em` |
| `Display / Portal` | `Bricolage Grotesque` | 800 | `82px` | `28px` | `1.00` | `-0.02em` |
| `Heading / H1` | `Bricolage Grotesque` | 800 | `48px` | `28px` | `1.08` | `-0.02em` |
| `Heading / H2` | `Bricolage Grotesque` | 700 | `28px` | `22px` | `1.15` | `-0.01em` |
| `Heading / H3` | `Bricolage Grotesque` | 700 | `20px` | `18px` | `1.25` | `-0.005em` |
| `Body / Large` | `Plus Jakarta Sans` | 400 | `18px` | `15px` | `1.65` | `0` |
| `Body / Regular` | `Plus Jakarta Sans` | 400 | `14px–16px` | `14px` | `1.55` | `0` |
| `UI / Button` | `Plus Jakarta Sans` | 600 | `14px–15px` | `14px` | `1.00` | `0` |
| `Mono / Kicker` | `JetBrains Mono` | 700 | `12px` | `10px` | `1.20` | `+0.10em` |
| `Mono / Badge` | `JetBrains Mono` | 500 | `11px` | `11px` | `1.20` | `0` |

### 2.4 Spacing, Radius & Elevation
- **Base Unit:** `4px` grid (`4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 96`).
- **Containers:** `max-w-7xl` (`1280px`) with `px-5` (mobile), `px-8` (tablet `834px`), `px-20` (desktop `1440px`). Use `overflow-x-clip` (never `overflow-x-hidden` on sticky ancestors).
- **Radii:** Inputs `12px`, Thumbnails `14–16px`, Cards/Folders `20–24px`, Hero Portrait/Mockups `28px`, Pills/Buttons `9999px`.
- **Effects:**
  - `Elevation / Card Soft`: `0 12px 28px -4px rgba(15, 23, 42, 0.16)`
  - `Glow / Sage Active`: `0 8px 24px 0 rgba(167, 215, 150, 0.28)`
  - `Elevation / Polaroid`: `0 16px 32px -6px rgba(15, 23, 42, 0.24)`

---

## 3. Layout & Navigation Grammar
- **Breakpoints:** Mobile `390px` (1 col), Tablet `834px` (2 cols — strictly zero horizontal clipping), Desktop `1440px` (3 cols for cards, 2 cols for About/Timelines/Contact).
- **Primary Navigation:** Fixed centered floating pill bar (`Home`, `About`, `Portfolio`, `Contact`) with ghost mascot sitting above the active pill; smoothly highlights the active section via `IntersectionObserver` across `#111C16` and `#14211A`.
- **Secondary Navigation:** Breadcrumb + `← Back to Projects` on `/project/[slug]` and `/projects`.

---

## 4. Mandatory 5-State Component Matrix

| Module | Default / Populated | Empty State | Loading / Skeleton | Error / Offline | Success / Confirmation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Projects Showcase & Archive** | Responsive 3-col grid with Live/GitHub/Details | *"No projects match your filter"* + `Reset Filters` button | 3 shimmer cards preserving exact `200px` thumbnail aspect ratio (CLS 0) | Static SSG fallback guarantees availability | Active tab sage glow + smooth layout transition |
| **Live Supabase Guestbook** | Paginated feed (10/page) with avatar, name, relative time, message | *"Be the first to leave a note!"* illustration + focus input CTA | 3 comment skeleton rows matching avatar + 2-line height | *"Guestbook temporarily unavailable"* + `Retry` button | Optimistic prepend + Sonner toast *"Komentar berhasil dikirim!"* |
| **Contact Form (`Hubungi Saya`)** | Visible labels, clean inputs, `Kirim Pesan ↗` + `Copy Email` | Ready state with helpful placeholder examples | Disabled submit button with inline spinner *"Mengirim..."* | Inline red error under invalid field OR rate-limit toast with direct email fallback | Inline green confirmation banner + form reset + toast |
| **CV Previewer & Lightbox Modal** | High-res preview + zoom/page controls + close `✕` | N/A (bound to valid asset) | Centered spinner inside fixed-height preview frame | Fallback *"Preview gagal dimuat"* + direct `Download PDF` button | Instant download trigger / clean focus restoration on close |
| **3D Frosted Glass Folders** | Closed frosted state with subtle 2-card peek | Displays `0 Items` gracefully without broken layout | Static CSS render (zero JS blocking) | Falls back to flat card link if 3D perspective unsupported | Smooth `-24deg` hinge open + fanned cards + `...` menu |

---

## 5. UX Copy & Micro-Interaction Rules
- **Tone of Voice:** Confident, warm, concise, builder-authentic (natural Indonesian/English bilingual harmony matching target tech audience).
- **Motion Signature:**
  - Global easing: `cubic-bezier(0.16, 1, 0.3, 1)` (`duration: 300–500ms`).
  - Primary CTA: subtle `-2px` hover lift, `scale(0.96)` active press, dual-span text-roll + arrow `-45deg` rotation.
  - Reduced Motion: `@media (prefers-reduced-motion: reduce)` disables parallax, marquee, mascot bounce, and portal zoom, replacing them with `150ms` opacity fades.

---

## 6. Consistency Checklist (Verify on Every PR)
- [ ] All colors/spacing/radii reference CSS variables (no arbitrary raw hex duplicates).
- [ ] Zero emojis used as UI icons (use `lucide-react` or custom SVG).
- [ ] Every form input has a visible `<label>` and focus ring.
- [ ] Every interactive target is at least `44×44px` on touch devices.
- [ ] Tested at `390px`, `834px`, and `1440px` with zero horizontal scrollbar.
