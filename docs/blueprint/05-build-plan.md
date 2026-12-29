# 05 — Vertical-Slice Build Plan

This build plan breaks [04-architecture.md](./04-architecture.md) into verifiable **vertical slices** mapped directly to [02-prd.md](./02-prd.md) and [03-design-contract.md](./03-design-contract.md). Every slice ends with an executable verification check.

---

## Slice 0 — Walking Skeleton, Option B Matte Evergreen Tokens & Nature Media Pipeline
- **Goal & PRD Traceability:** Bootstrap Next.js App Router + TypeScript + Tailwind v4 + Option B Matte Evergreen CSS tokens (`#111C16`, `#1B2C24`, `#A7D796`, `#67B7C4`, `#F2F5F0`) + `<NatureBackdrop />` photography scrim component + base UI primitives (`Button`, `Badge`, `InputField`, `Modal`) + typed content modules + clean CI checks.
- **Files / Modules Touched:**
  - `package.json`, `next.config.ts`, `tsconfig.json`, `.env.example`
  - `src/app/layout.tsx`, `src/app/globals.css` (Option B semantic variables + fonts)
  - `public/nature/*`, `src/data/nature-media.ts` (curated mountain, twilight coast, aurora, pine forest photography manifest with `blurDataURL`)
  - `src/types/portfolio.ts`, `src/data/profile.ts`, `src/data/projects.ts`, `src/data/credentials.ts`, `src/data/faq.ts`
  - `src/components/ui/Button.tsx`, `Badge.tsx`, `Modal.tsx`, `NatureBackdrop.tsx`
- **Definition of Done & Verification:**
  - [x] `npm run typecheck` and `npm run lint` pass with 0 errors.
  - [x] `npm run build` succeeds cleanly.
  - [x] Design tokens render accurately in browser with zero console errors.

---

## Slice 1 — Dark Prologue: 4-Layer Parallax Hero + Mascot Pill Navbar + About & Easter Egg
- **Goal & PRD Traceability:** Deliver `F-01`, `F-02`, and `F-03` end-to-end on `/`.
- **Files / Modules Touched:**
  - `src/components/layout/FloatingMascotNavbar.tsx`, `SmoothScrollProvider.tsx`
  - `src/components/sections/ParallaxHero.tsx`
  - `src/components/sections/AboutSection.tsx` (Portrait Alter-Ego Easter Egg + KPI strip + CTAs)
- **Definition of Done & Verification:**
  - [ ] Parallax layers animate smoothly on scroll (60fps) and disable cleanly under `prefers-reduced-motion: reduce`.
  - [ ] Mascot indicator follows active section pill and mobile drawer works at `390px`.
  - [ ] Portrait Easter Egg toggles via both hover and click/keyboard (`aria-pressed`).

---

## Slice 2 — Interactive Timelines & 3D Frosted Glass Folders
- **Goal & PRD Traceability:** Deliver `F-04` and `F-05` inside `#about`.
- **Files / Modules Touched:**
  - `src/components/sections/InteractiveTimeline.tsx` (Education & Experience)
  - `src/components/sections/GlassFolders.tsx` (3D macOS frosted folders: Projects, Certificates, Awards + `...` popover)
- **Definition of Done & Verification:**
  - [ ] Clicking or tabbing timeline items transfers active glowing node highlight; zero truncated titles at `390px`, `834px`, and `1440px`.
  - [ ] Clicking a Glass Folder hinges front flap (`-24deg`) and fans cards; `Explore All` jumps to `#portfolio` with the matching tab selected.

---

## Slice 3 — `PORTOFOLIO` Letter-Portal Transition (Matte Evergreen Aurora Aperture)
- **Goal & PRD Traceability:** Deliver `F-06` seamlessly bridging `#111C16` (Evergreen Pine) to `#14211A` (Deep Alpine Mist).
- **Files / Modules Touched:**
  - `src/components/sections/LetterPortal.tsx` (`role="radiogroup"`, GSAP ScrollTrigger zoom + aurora aperture)
- **Definition of Done & Verification:**
  - [x] Selecting any letter via click or Arrow keys updates `aria-checked="true"` and zoom focal point.
  - [x] Respects `prefers-reduced-motion` cleanly with zero heavy canvas loop drain.

---

## Slice 4 — Tabbed Showcase, `/projects` Archive, `/project/[slug]` & Lightbox Modal
- **Goal & PRD Traceability:** Deliver `F-07`, `F-08`, `F-09`, and `F-10`.
- **Files / Modules Touched:**
  - `src/components/sections/PortfolioShowcase.tsx` (Tabs: Projects / Certificates & Roles / Honors & Delivery + responsive 1/2/3-col grid + integrated Lightbox modal)
  - `src/app/projects/page.tsx` (Search + Category filters + empty state)
  - `src/app/project/[slug]/page.tsx` (`generateStaticParams`, `generateMetadata`, Case Study layout, Live Demo + GitHub + Next/Prev)
  - `src/app/not-found.tsx`
- **Definition of Done & Verification:**
  - [x] Zero horizontal card clipping at `834px` and `862px`.
  - [x] Every project card exposes Live Demo (or Prototype), GitHub, and Details link.
  - [x] Clicking any Certificate/Award opens keyboard-accessible Lightbox (`Esc` / button close).
  - [x] `npm run build` pre-renders all `/project/[slug]` routes cleanly.

---

## Slice 5 — Contact Hub, Live Supabase Guestbook, Editorial Footer & Legal Modals
- **Goal & PRD Traceability:** Deliver `F-11` and `F-12` end-to-end with real persistence and validation.
- **Files / Modules Touched:**
  - `supabase/migrations/001_init.sql` (tables, RLS, `guestbook-avatars` storage bucket)
  - `src/lib/supabase-server.ts`, `src/lib/validators.ts`, `src/lib/rate-limit.ts` (Upstash Redis REST + in-memory fallback)
  - `src/actions/contact.ts`, `src/actions/guestbook.ts`
  - `tests/validators.test.ts`
  - `src/components/sections/ContactHub.tsx` (`Hubungi Saya`, `1-Click Copy Email`, `Find Me`, `Event Activity`)
  - `src/components/features/GuestbookPanel.tsx` (paginated feed + <= 2MB avatar upload + skeleton/empty/error states)
  - `src/components/layout/EditorialFooter.tsx` (with integrated `Privacy Policy` & `Terms of Service` modals)
- **Definition of Done & Verification:**
  - [x] Unit tests for Zod validators (`npm test`) pass.
  - [x] Contact submit persists to Supabase + sends Resend notification + displays toast; invalid fields show inline errors.
  - [x] Guestbook rejects files > 2MB or invalid MIME, prepends valid comment with avatar, and falls back gracefully if DB unreachable.
  - [x] Footer `Privacy Policy` and `Terms of Service` open accessible modals.

---

## Slice 6 — P1 Interactive Enhancements (Polaroid Scrapbook, CV Previewer, Mini-FAQ)
- **Goal & PRD Traceability:** Deliver `F-13`, `F-14`, and `F-15` matching Figma pages 2 and 4.
- **Files / Modules Touched:**
  - `src/components/sections/PolaroidGallery.tsx` (click-to-deal stack + reset)
  - `src/components/features/CvPreviewModal.tsx` (zoom `- / 100% / +`, print & direct PDF download)
  - `src/components/sections/FaqSection.tsx` (filterable accordion)
- **Definition of Done & Verification:**
  - [x] Polaroid stack deals smoothly without overflowing mobile/tablet containers.
  - [x] `Preview CV` opens modal with working zoom and direct PDF download.
  - [x] FAQ filter pills filter items accurately with smooth expand/collapse.

---

## Slice 7 — Polish, SEO, QA Audit & Production Launch (Stage 6 Gate)
- **Goal & PRD Traceability:** Complete Stage 6 (`06-qa-report.md` & `07-launch-checklist.md`) before production release.
- **Files / Modules Touched:**
  - `src/app/sitemap.ts`, `src/app/robots.ts`, JSON-LD structured data in `page.tsx` & `project/[slug]/page.tsx`
  - `docs/blueprint/06-qa-report.md`, `docs/blueprint/07-launch-checklist.md`
- **Definition of Done & Verification:**
  - [x] `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` all exit 0.
  - [x] Stage 6 QA report & Launch/Rollback runbook documented.
  - [ ] Production deployed on Vercel with live env vars and smoke-tested end-to-end.
