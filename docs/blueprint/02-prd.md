# 02 — Product Requirements Document (PRD)

## 1. Executive Summary & Traceability
- **Product:** Interactive Portfolio Website (Eka Wahyu Edition)
- **Essence Anchor:** Grounded in [01-essence.md](./01-essence.md) — deliver a memorable dark-to-light interactive portfolio that maximizes creative delight while guaranteeing fast scanning, zero-clipping responsiveness, and frictionless recruiter/client conversion.
- **Scale Tier:** Tier 2 — Standard Production
- **Design Source of Truth:** Figma File `Portofolio Interaktif Modern (Eka Wahyu Edition)` (`https://www.figma.com/design/j1Z3uQKmwD45jPZmgAbdKE`)
- **Online PRD Mirror:** Google Docs (`https://docs.google.com/document/d/1fNgFf4XAJRo1JtxEXK-sPByQSTaFYyc-YTb6AI4r2Jk/edit`)

---

## 2. User Roles & Permissions

| Role | Primary Goal | Permissions / Access Boundaries |
| :--- | :--- | :--- |
| **Public Visitor** (Recruiter, Client, Peer) | Browse story, inspect projects/CV/credentials, contact owner, leave guestbook comment. | Read all public pages & guestbook comments; submit contact form (rate-limited); post guestbook comment + optional avatar <= 2MB (rate-limited, validated). Cannot edit/delete others' comments or read private contact messages. |
| **Portfolio Owner (Admin)** | Manage portfolio content, moderate guestbook, review contact inquiries. | Manages static content via Git (`src/data/*`); manages Supabase tables & storage directly via Supabase Dashboard (RLS protects `contact_messages` from public reads). |

---

## 3. Scope Boundaries

### Must-Have (P0 — v1 Launch)
- **`F-01` Floating Pill Navbar + Adaptive Mascot Indicator**
- **`F-02` 4-Layer Sticky Scroll Parallax Hero + Live Availability Badge**
- **`F-03` About Profile + Portrait Alter-Ego Easter Egg + KPI Strip**
- **`F-04` Interactive Education & Experience Timelines (Non-Truncated)**
- **`F-05` 3D Frosted Glass Folders (`Projects`, `Certificates`, `Awards`)**
- **`F-06` `PORTOFOLIO` Interactive Letter-Portal Transition (Matte Evergreen Aurora Aperture)**
- **`F-07` Tabbed Showcase (`Projects`, `Certificates & Roles`, `Honors & Delivery`) + Responsive Grid**
- **`F-08` Dedicated Project Detail Pages (`/project/[slug]`) with Live Demo & GitHub Links**
- **`F-09` Projects Archive Page (`/projects`) with Live Search & Category Filters**
- **`F-10` Fullscreen Certificate/Award Lightbox Modal**
- **`F-11` Contact Hub (`Hubungi Saya` Form, `1-Click Copy Email`, `Find Me` Social Bento, `Event Activity`)**
- **`F-12` Live Supabase Guestbook (Real-time List, Avatar Upload, Rate-Limited Submission) + Editorial Footer & Legal Modals**

### Implemented P1 Enhancements (Shipped in v1)
- **`F-13` Interactive Polaroid Scrapbook Gallery** (progressive click-to-deal nature photo stack with shuffle/reset — *implemented in `PolaroidGallery.tsx`*).
- **`F-14` Interactive CV Previewer Modal** (zoom `- / 100% / +`, print & direct PDF download — *implemented in `CvPreviewModal.tsx`*).
- **`F-15` Filterable Mini-FAQ Accordion** (`Semua`, `Kolaborasi`, `Tech Stack`, `Ketersediaan` — *implemented in `FaqSection.tsx`*).

### Future (Post-v1 Backlog)
- **`F-16` Dual-Theme Manual Override** (optional manual light/dark toggle in navbar).

### Out of Scope (Non-Goals)
- Blocking fullscreen onboarding splash screens.
- User authentication / login accounts for visitors.
- CMS admin dashboard or paid digital storefront checkout (QRIS/Stripe).
- Auto-playing background audio.

---

## 4. Core User Journeys

### Journey 1: Recruiter Fast-Scan & Project Verification
- **Trigger:** Recruiter opens `/` from LinkedIn or CV link.
- **Steps:**
  1. Hero loads immediately (< 2.2s LCP) with clear role, availability badge, and floating pill nav.
  2. Clicks `Portfolio` pill (or scrolls through `#about` → `PORTOFOLIO` portal) to land on `#portfolio`.
  3. Inspects project card → clicks `Live Demo ↗`, `GitHub ↗`, or `Details →` to open `/project/[slug]`.
  4. Clicks `Preview CV` in `#about` to inspect or download PDF.
- **Success State:** Recruiter verifies skills, live deployments, source code, and CV in <= 90 seconds.
- **Edge & Failure Cases:**
  - *Reduced motion enabled:* Parallax and letter-portal zoom gracefully fall back to clean instant scroll/fade transitions.
  - *Project has no live URL (e.g., UI/UX Figma prototype):* `Live Demo` button cleanly adapts to `Figma Prototype ↗` or hides without broken `#` links.

### Journey 2: Client Inquiry & Quick Contact
- **Trigger:** Prospective client scrolls to `#contact` or clicks `Contact` in navbar.
- **Steps:**
  1. Either clicks `Copy Email` (instant clipboard copy + Sonner toast confirmation) OR fills `Hubungi Saya` (`Nama`, `Email`, `Pesan`) and submits.
  2. Server Action validates via Zod, stores in `contact_messages`, and sends email notification via Resend.
- **Success State:** Inline success state + toast *"Pesan terkirim! Estimasi balasan < 24 jam."* and form resets.
- **Edge & Failure Cases:**
  - *Invalid email / empty message:* Field-level inline error message next to the invalid input.
  - *Rate limit exceeded (> 3 submits/10 min per IP):* Polite error toast with direct fallback email copy option.
  - *Resend API timeout:* Message still persisted in Supabase; user sees confirmation without losing data.

### Journey 3: Community Visitor Interactive Exploration & Guestbook Post
- **Trigger:** Peer developer explores interactive elements and leaves a comment.
- **Steps:**
  1. Hovers/clicks portrait in `#about` to trigger Alter-Ego Easter Egg.
  2. Clicks a 3D Glass Folder (`Projects` / `Certificates` / `Awards`) to fan cards open, or uses `...` → `Explore All`.
  3. Selects a letter in `PORTOFOLIO` (`role="radiogroup"`) and scrolls through to Light Mode.
  4. Submits comment + optional avatar (<= 2MB PNG/JPEG/WebP) in `Live Guestbook`.
- **Success State:** Comment appears immediately at top of feed with avatar and relative timestamp.
- **Edge & Failure Cases:**
  - *Oversized file (> 2MB) or invalid MIME:* Client-side + server-side rejection with clear message *"Ukuran foto maksimal 2MB (JPG/PNG/WebP)"*.
  - *Empty guestbook (first launch):* Friendly empty state inviting the first visitor to sign.
  - *Supabase unreachable:* Graceful fallback state with `Retry` button; rest of portfolio remains 100% functional (SSG).

---

## 5. Functional Requirements & Acceptance Criteria (P0)

### `F-01` Floating Pill Navbar + Adaptive Mascot Indicator
- **Description:** Fixed top pill navigation (`Home`, `About`, `Portfolio`, `Contact`) with spring-animated mascot above active link and automatic Dark↔Light glass adaptation based on scroll position.
- **Acceptance Criteria:**
  - [ ] Active pill tracks scroll section accurately via `IntersectionObserver` without anchor mismatch.
  - [ ] Mascot animates smoothly between pills (`layoutId` spring) and pauses blinking under `prefers-reduced-motion`.
  - [ ] Mobile (`< 768px`) renders compact pill bar with accessible `Menu` drawer (`aria-expanded`, `Esc` closes).

### `F-02` 4-Layer Sticky Scroll Parallax Hero
- **Description:** Full-viewport sticky parallax scene (`180svh–220svh` scroll track) revealing `WELCOME TO MY PORTOFOLIO` behind mountain silhouettes + top-right live availability pill (`Open for Projects · Replies <24h`).
- **Acceptance Criteria:**
  - [ ] Uses GPU-only `transform` updates; zero layout thrashing; 60fps on desktop and mobile.
  - [ ] Static fallback renders cleanly when `prefers-reduced-motion: reduce` is active.

### `F-03` About Profile + Portrait Easter Egg + KPI Strip
- **Description:** Two-column dark profile with interactive portrait (hover/click swaps to alter-ego overlay), bio, 3 KPI metrics, and `Preview CV` + `View Projects` CTAs.
- **Acceptance Criteria:**
  - [ ] Easter egg works on both mouse hover and keyboard/tap toggle (`aria-pressed`).
  - [ ] All CTA buttons meet >= 44px height and WCAG AA contrast (>= 4.5:1).

### `F-04` Interactive Education & Experience Timelines
- **Description:** Two numbered vertical timelines where clicking/focusing any entry transfers the glowing active node highlight (`01`, `02`, ...).
- **Acceptance Criteria:**
  - [ ] Zero ellipsis truncation on institution/role titles at `390px`, `834px`, and `1440px`.
  - [ ] Zero empty/invisible focusable `<button>` elements.

### `F-05` 3D Frosted Glass Folders (`Projects`, `Certificates`, `Awards`)
- **Description:** Three tactile skeuomorphic frosted glass folders with mouse tilt, hover flap hinge (`-11deg`), click-to-open fanned cards (`-24deg`), and `...` options menu (`Open Folder` / `Explore All`).
- **Acceptance Criteria:**
  - [ ] Keyboard operable (`Enter`/`Space` toggles open state; `Esc` closes popover menu).
  - [ ] `Explore All` smoothly scrolls to `#portfolio` and activates the matching tab.

### `F-06` `PORTOFOLIO` Interactive Letter-Portal Transition
- **Description:** Full-viewport `radiogroup` of letters `P-O-R-T-O-F-O-L-I-O` (default `R`) that reveals atmospheric aurora/mountain photography through the selected letter aperture and smoothly transitions from `#111C16` (Evergreen Pine) to `#14211A` (Deep Alpine Mist).
- **Acceptance Criteria:**
  - [x] Clicking or arrow-key navigating updates the selected portal letter (`aria-checked="true"`).
  - [x] Respects `prefers-reduced-motion` without layout thrashing.

### `F-07` Tabbed Showcase (`Projects`, `Certificates & Roles`, `Honors & Delivery`)
- **Description:** Filterable tab bar with active sage highlight (`#A7D796`) displaying responsive card grids (1 col mobile, 2 cols tablet `834px`, 3 cols desktop `1440px`).
- **Acceptance Criteria:**
  - [x] Zero horizontal card clipping at `834px–862px` viewport widths.
  - [x] Every project card exposes `Live Demo ↗` (or Prototype), `GitHub ↗`, and `Details →`.

### `F-08` Project Detail Pages (`/project/[slug]`)
- **Description:** Statically generated (`generateStaticParams`) case study pages with breadcrumb, hero mockup, 4-card metadata strip, Problem/Solution/Architecture narrative, tech badges, Live/GitHub CTAs, and Next/Prev navigation.
- **Acceptance Criteria:**
  - [ ] Dynamic `generateMetadata` outputs unique `<title>`, `<meta name="description">`, and OpenGraph tags per project.
  - [ ] Unknown slug returns custom branded `404` page.

### `F-09` Projects Archive Page (`/projects`)
- **Description:** Searchable, filterable archive of all projects (`All`, `Web App`, `UI/UX`, `AI`, `Mobile`).
- **Acceptance Criteria:**
  - [ ] Real-time client filtering updates results in < 50ms; displays helpful empty state with `Reset Filters` CTA when 0 matches.

### `F-10` Fullscreen Certificate & Award Lightbox Modal
- **Description:** Accessible dark-backdrop modal displaying high-res credential image + issuer/ID metadata + Prev/Next + `Esc`/button close.
- **Acceptance Criteria:**
  - [ ] Traps focus while open, restores focus on close, locks background scroll cleanly.

### `F-11` Contact Hub & Quick Actions
- **Description:** `Hubungi Saya` form with visible labels + Zod validation, `1-Click Copy Email` button, `Find Me` 2×2 social bento, and clickable `Event Activity` card.
- **Acceptance Criteria:**
  - [ ] Visible `<label>` associated via `htmlFor` on every input.
  - [ ] Honeypot field + server-side rate limiting block automated spam.

### `F-12` Live Supabase Guestbook + Editorial Footer & Legal Modals
- **Description:** Persisted visitor guestbook with optional avatar upload (<= 2MB), pagination (`Load More`, 10/page), plus editorial footer with `Back to Top` and functional `Privacy Policy` & `Terms of Service` modals.
- **Acceptance Criteria:**
  - [ ] Uploaded avatars validated for MIME (`image/jpeg`, `image/png`, `image/webp`) and size (<= 2MB) server-side.
  - [ ] Comment text sanitized against XSS and capped at 500 characters.
  - [ ] Footer `Privacy Policy` and `Terms of Service` open readable accessible modals.

---

## 6. Non-Functional Requirements (Measurable)
- **Performance:** Lighthouse Performance >= 90 (Desktop) / >= 85 (Mobile); LCP < 2.2s; CLS < 0.05; INP < 150ms; active DOM nodes < 1,500.
- **Responsiveness:** Zero horizontal overflow across `390px`, `768px`, `834px`, `1280px`, and `1440px`.
- **Accessibility:** WCAG 2.1 AA contrast (`>= 4.5:1` body, `>= 3:1` large display), full keyboard navigation, visible focus rings, `prefers-reduced-motion` support.
- **Security & Privacy:** Supabase RLS enabled on all tables; `contact_messages` non-readable publicly; zero secrets in client bundles; Zod validation + IP rate limiting on all mutations.
- **SEO & Discoverability:** Clean URLs, `sitemap.ts`, `robots.ts`, JSON-LD `Person` & `CreativeWork` structured data, dynamic OpenGraph images.

---

## 7. Open Assumptions & Risks
1. **Personal Content Assets:** Profile portrait, alter-ego overlay image, CV PDF, project screenshots, and Polaroid photos will use clean placeholder/editable slots in `public/uploads/*` until swapped with final personal media.
2. **Mobile Parallax & Smooth Scroll:** Lenis smooth scroll can conflict with native iOS momentum scrolling; we will disable Lenis on coarse-pointer/touch devices and rely on native scrolling + lightweight CSS/GSAP transforms.
3. **Guestbook Moderation:** Public guestbooks can attract spam; mitigated via Zod length checks, honeypot field, IP rate limiting, and Supabase Dashboard moderation.
