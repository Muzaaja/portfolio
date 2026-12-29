# 04 — System & Technical Architecture

## 1. Constraints & Architectural Drivers
Grounded in [01-essence.md](./01-essence.md), [02-prd.md](./02-prd.md), and [03-design-contract.md](./03-design-contract.md):
- **SEO & Instant First Paint:** Portfolio routes (`/`, `/projects`, `/project/[slug]`) must be statically pre-rendered (SSG) with clean URLs and dynamic OpenGraph metadata (fixing `HashRouter` limitations observed in references).
- **Rich Client Motion Without Mobile Jank:** Must orchestrate 4-layer scroll parallax, 3D glass folders, mascot spring transitions, and the `PORTOFOLIO` letter-portal zoom at 60fps while degrading cleanly under `prefers-reduced-motion` and touch devices.
- **Lightweight Dynamic Persistence:** Needs a real-time persisted **Guestbook** (with <= 2MB avatar uploads) and **Contact Form** (persisted + instant email notification) without maintaining a dedicated backend server.
- **Low Cost & Zero-Ops Maintenance:** Fits comfortably within free/hobby tiers (Vercel + Supabase + Resend) with zero server administration.

---

## 2. Stack Comparison & Recommendation

| Criteria | Option A: **Next.js (App Router) + Supabase + Resend + Vercel** *(Recommended)* | Option B: Astro 5 (React Islands) + Supabase + Cloudflare Pages | Option C: Vite React SPA + Supabase + Vercel |
| :--- | :--- | :--- | :--- |
| **SEO & Clean Routing** | Excellent (native SSG/ISR, `generateStaticParams`, dynamic OG) | Excellent (zero-JS by default, great SSG) | Weak (CSR-only unless manual SSR/prerender added) |
| **Shared Motion & State** | Seamless (single React tree shares `Motion` `layoutId` across navbar, tabs, modals, and route transitions) | Harder (isolated islands complicate shared `Motion` state & smooth Lenis/GSAP coordination) | Seamless client tree, but poor initial LCP & SEO |
| **Backend Mutations** | Native Server Actions (`'use server'`) for Contact, Guestbook, Zod validation & Resend | Requires separate Cloudflare Pages Functions / API routes | Requires separate serverless functions or exposing direct Supabase client writes |
| **Ecosystem & Complexity** | Mature, single TypeScript repo, first-class `next/image` & `next/font` | Low JS overhead, but higher friction for highly interactive app-like portfolios | Simple dev loop, fails SEO/OG requirement |
| **Estimated Cost (v1)** | \$0/month (Free tiers: Vercel Hobby, Supabase Free, Resend Free) | \$0/month | \$0/month |

**Recommendation:** **Option A — Next.js 15+ (App Router) + TypeScript + Tailwind CSS v4 + Motion + GSAP ScrollTrigger + Supabase + Resend + Vercel.** It uniquely combines static SEO performance (`next/image`, `next/font`, SSG) with a unified React motion tree for our signature interactions and secure Server Actions for Guestbook/Contact mutations.

---

## 3. Architecture Decision Records (ADRs)

### ADR-01: Next.js App Router with SSG + Server Actions
- **Decision:** Use Next.js App Router with static generation for `/`, `/projects`, `/project/[slug]`, and Server Actions for all mutations (`submitContact`, `createGuestbookComment`).
- **Rationale:** Keeps API secrets (`RESEND_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) strictly server-side while delivering sub-second TTFB via Edge CDN.
- **Trade-off accepted:** Slightly larger base JS runtime (~85 KB gzipped) than Astro, mitigated by keeping static sections as React Server Components (RSC).

### ADR-02: Hybrid Motion Engine (Motion + GSAP ScrollTrigger + Desktop-Only Lenis)
- **Decision:** Use `motion` (Framer Motion) for UI state transitions (mascot `layoutId`, modals, tabs, accordion, Polaroid deal) and `gsap` + `ScrollTrigger` exclusively for scroll-scrubbed timelines (4-layer Parallax Hero & `PORTOFOLIO` Letter-Portal zoom). Enable `lenis` only on fine-pointer desktop devices (`(pointer: fine)`).
- **Rationale:** Scrubbed scroll animations are significantly smoother and more predictable in GSAP than React state loops; disabling Lenis on touch devices eliminates iOS Safari scroll jank observed in references.
- **Trade-off accepted:** Two animation libraries in bundle, isolated via dynamic/client-only imports inside interactive islands.

### ADR-03: Typed TypeScript Content Modules (`src/data/*`) for Static Content
- **Decision:** Store Profile, Education, Experience, Projects, Certificates, Awards, FAQ, and Gallery metadata in `src/data/*.ts` rather than a headless CMS in v1.
- **Rationale:** Zero external CMS latency, compile-time type safety, instant Git-based rollbacks, and zero extra vendor setup (YAGNI).
- **Trade-off accepted:** Updating a project requires a Git commit/push (auto-deployed in ~30s via Vercel).

### ADR-04: Supabase PostgreSQL + Storage for Guestbook & Contact Persistence
- **Decision:** Use Supabase PostgreSQL with Row Level Security (RLS) for `guestbook_comments` and `contact_messages`, and a public read / server-validated write Storage bucket (`guestbook-avatars`) for optional visitor avatars.
- **Rationale:** Directly supports the signature Live Guestbook feature with built-in Postgres + Storage in one free-tier service.
- **Trade-off accepted:** Supabase free tier pauses after 7 days of zero DB activity; mitigated by Vercel Analytics traffic or an optional lightweight weekly health ping if needed.

### ADR-05: Lightweight CSS/SVG Portal Backdrop (Zero Heavy Canvas Drain)
- **Decision:** Replace multiple full-screen animated canvases with a hardware-accelerated atmospheric photography + CSS/GSAP aperture inside `<LetterPortal />`, avoiding idle `requestAnimationFrame` loops on mobile devices.
- **Rationale:** Eliminates idle GPU/battery drain while delivering richer Matte Evergreen visual depth.
- **Trade-off accepted:** Uses curated nature photography (`public/nature/*`) rather than procedural canvas lines.

### ADR-06: Sonner + Lucide React (Replacing SweetAlert2)
- **Decision:** Use `sonner` (~4 KB) for toast notifications and `lucide-react` for crisp tree-shaken SVG icons.
- **Rationale:** Replaces 24.4 KB SweetAlert2 CSS overhead with an accessible, non-blocking toast system matching our design contract.
- **Trade-off accepted:** None.

### ADR-07: Nature Photography Pipeline (AVIF/WebP + LQIP Blur + Luminance Scrims)
- **Decision:** Centralize all atmospheric nature & natural-phenomena photography (misty pine mountains, twilight coastlines, aurora skies, ocean waves, forest trails) in `public/nature/*` indexed by `src/data/nature-media.ts`, rendered via a reusable `<NatureBackdrop />` component wrapping `next/image` with `placeholder="blur"`, art-directed `sizes`, and calibrated matte-pine luminance scrims (`#111C16`).
- **Rationale:** Heavy photographic imagery is a core selling point of Option B (*Matte Evergreen & Misty Alpine*); `next/image` AVIF/WebP negotiation + LQIP blur keeps LCP < 2.2s and CLS < 0.05 while scrims guarantee WCAG AA `>= 4.5:1` legibility over every photo.
- **Trade-off accepted:** Requires curated high-resolution CC0/custom landscape assets (~150–250 KB WebP each) committed or hosted on CDN.

---

## 4. High-Level System Diagram

```mermaid
flowchart TD
    Visitor["Visitor Browser (Desktop 1440px / Tablet 834px / Mobile 390px)"]

    subgraph Vercel["Vercel Edge & Serverless Runtime"]
        SSG["Next.js App Router (RSC / SSG Pages: /, /projects, /project/[slug])"]
        Actions["Next.js Server Actions (Zod Validation + Rate Limit + Honeypot)"]
        StaticData["Typed Content Modules (src/data/*.ts)"]
    end

    subgraph Supabase["Supabase Cloud"]
        DB[("PostgreSQL (guestbook_comments, contact_messages) + RLS")]
        Storage[("Supabase Storage (guestbook-avatars bucket)")]
    end

    Resend["Resend Email API (Owner Notification)"]

    Visitor -->|"HTTPS GET (Cached SSG HTML + Assets)"| SSG
    SSG --> StaticData
    Visitor -->|"Fetch Paginated Guestbook (GET / Server Read)"| DB
    Visitor -->|"Submit Contact Form / Guestbook + Avatar"| Actions
    Actions -->|"Validated Insert (Service Role)"| DB
    Actions -->|"Validated Avatar Upload (<=2MB WebP/PNG/JPG)"| Storage
    Actions -->|"Send Inquiry Notification Email"| Resend
```

---

## 5. Repository & Folder Structure (Ownership-Based, YAGNI)

```text
d:\Project\Portofolio\
├── docs/
│   ├── blueprint/                  # Single source of truth (01-essence -> 07-launch-checklist)
│   └── cv/                         # Printable HTML/ATS CV sources
├── public/
│   ├── nature/                     # Curated moody nature photography (mountains, coast, aurora, forest, waterfall)
│   └── cv/                         # Resume PDF / HTML served by CV Previewer & Download
├── src/
│   ├── app/                        # Next.js App Router routes & global layout
│   │   ├── layout.tsx              # next/font/google (Bricolage, Plus Jakarta, JetBrains Mono), metadata, Toaster
│   │   ├── globals.css             # Tailwind v4 + Option B Matte Evergreen Semantic CSS Variables
│   │   ├── page.tsx                # RSC composition root (ISR revalidate = 60) with JSON-LD & PortfolioUIProvider
│   │   ├── projects/page.tsx       # /projects searchable & filterable archive
│   │   ├── project/[slug]/page.tsx # /project/[slug] static case study page
│   │   ├── not-found.tsx           # Branded 404 page
│   │   ├── sitemap.ts              # Dynamic XML sitemap
│   │   └── robots.ts               # Search crawler directives
│   ├── actions/                    # Server Actions (mutation boundary)
│   │   ├── contact.ts              # submitContactAction (Zod + honeypot + rate-limit + DB + Resend)
│   │   └── guestbook.ts            # createGuestbookAction + fetchGuestbookPage
│   ├── components/
│   │   ├── providers/              # PortfolioUIProvider (thin client context for activeTab + CV modal)
│   │   ├── ui/                     # Design system primitives (Button, Badge, Modal, NatureBackdrop)
│   │   ├── layout/                 # FloatingMascotNavbar, EditorialFooter (with Legal modals), SmoothScrollProvider
│   │   ├── sections/               # ParallaxHero, AboutSection, InteractiveTimeline, GlassFolders,
│   │   │                           # LetterPortal, PortfolioShowcase (with Lightbox), PolaroidGallery, FaqSection, ContactHub
│   │   └── features/               # GuestbookPanel, CvPreviewModal
│   ├── data/                       # Strongly typed static content (profile.ts, projects.ts, credentials.ts, faq.ts, nature-media.ts)
│   ├── lib/                        # Shared utilities (supabase-server.ts, rate-limit.ts, validators.ts, cn.ts)
│   └── types/                      # Shared TypeScript interfaces (portfolio.ts)
├── supabase/
│   └── migrations/001_init.sql     # Versioned SQL schema + RLS policies + guestbook-avatars storage bucket
├── tests/
│   └── validators.test.ts          # Node native test suite for Zod schemas & avatar upload rules
├── .env.example                    # Documented required environment variables (no secrets)
├── .eslintrc.json                  # Next.js core-web-vitals + TypeScript lint config
└── next.config.ts                  # Image optimization & security headers
```

---

## 6. Data Schema & Persistence

### 6.1 Supabase PostgreSQL Schema (`supabase/migrations/001_init.sql`)

```sql
-- 1. Live Guestbook Comments
CREATE TABLE public.guestbook_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name VARCHAR(60) NOT NULL,
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 2 AND 500),
  avatar_url TEXT,
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_guestbook_created_at ON public.guestbook_comments (is_pinned DESC, created_at DESC);

-- 2. Contact Form Inquiries
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name VARCHAR(80) NOT NULL,
  sender_email VARCHAR(120) NOT NULL,
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 5 AND 2000),
  status VARCHAR(20) NOT NULL DEFAULT 'unread',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Row Level Security (RLS)
ALTER TABLE public.guestbook_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public can ONLY read guestbook comments; all writes go through validated Server Actions (service role)
CREATE POLICY "Public read guestbook"
  ON public.guestbook_comments FOR SELECT
  USING (true);

-- 4. Storage Bucket for Guestbook Avatars (<= 2MB, JPG/PNG/WebP)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('guestbook-avatars', 'guestbook-avatars', true, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public, file_size_limit = EXCLUDED.file_size_limit, allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Public read guestbook avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'guestbook-avatars');
```

### 6.2 Supabase Storage Policy
- Bucket: `guestbook-avatars` (Public Read, Private Write via Server Action using `SUPABASE_SERVICE_ROLE_KEY`).
- Upload constraints enforced server-side: allowed MIME types `image/jpeg`, `image/png`, `image/webp`; max size `2 * 1024 * 1024` bytes (2 MB); randomized UUID filename.

---

## 7. API, Integration & State Contracts

### 7.1 Server Actions Contract

| Action | Input (Zod Validated) | Return Envelope | Caching / Invalidation |
| :--- | :--- | :--- | :--- |
| `submitContactAction` | `{ name: string(2..80), email: email, message: string(5..2000), website?: "" }` *(honeypot)* | `{ ok: true } \| { ok: false, fieldErrors?: Record<string, string>, error: string }` | No cache; persists to DB + triggers Resend email |
| `createGuestbookAction` | `FormData`: `author_name(2..60)`, `message(2..500)`, `avatar?: File(<=2MB)`, `website?: ""` | `{ ok: true, comment: GuestbookComment } \| { ok: false, error: string }` | Calls `revalidatePath('/')` + returns newly created comment for instant UI prepend |
| `fetchGuestbookPage` | `{ offset: number, limit: 10 }` | `{ items: GuestbookComment[], totalCount: number, hasMore: boolean }` | `revalidate: 30` (or `no-store` for fresh pagination) |

### 7.2 Client vs Server State Ownership
- **Server / Static State:** Profile, Projects, Credentials, FAQ (`src/data/*`), initial Guestbook page 1 (fetched on server in `page.tsx` with graceful try/catch fallback).
- **Client UI State:** Active navbar section (`IntersectionObserver`), Mascot position, Portrait Easter Egg toggle, Glass Folder open ID, selected `PORTOFOLIO` portal letter, active Showcase tab (`projects | certificates | awards`), Lightbox/CV/Legal modal state, Polaroid dealt count, Archive search/filter query.

---

## 8. Security, Auth & Reliability
- **Zero Client Secrets:** `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` are imported exclusively in `src/lib/supabase-server.ts` and `src/actions/*` (guarded with `import 'server-only'`).
- **Input Validation & XSS Prevention:** All inputs validated with `zod`; React escapes rendered comment text automatically (never use `dangerouslySetInnerHTML`).
- **Anti-Spam Protection:** Hidden honeypot field (`website`) + per-IP sliding-window rate limiter (`3 requests / 10 minutes` on Contact and Guestbook via lightweight Upstash Redis or in-memory fallback with clear `429`-equivalent error message).
- **Security Headers (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restricting camera/microphone/geolocation.
- **Fault Isolation:** If Supabase or Resend is unreachable during runtime, static portfolio sections remain 100% available and only the Guestbook/Contact panel displays a localized retry fallback.

---

## 9. Performance, SEO & Observability
- **Rendering Strategy:** ISR (`revalidate = 60`) on `/` so live Supabase Guestbook entries stay fresh while retaining Edge caching; SSG (`generateStaticParams`) for `/projects` and `/project/[slug]`; `next/font/google` with `display: 'swap'` for zero layout shift (CLS < 0.05).
- **Media Optimization:** `next/image` with explicit `width`/`height` or `aspect-ratio` containers, `priority` only on Hero above-the-fold layers, lazy-loading for Gallery & Credentials.
- **SEO:** Dynamic `generateMetadata` per project slug, `sitemap.ts`, `robots.ts`, and `<script type="application/ld+json">` (`Person` on `/`, `CreativeWork` on `/project/[slug]`).
- **Observability:** `@vercel/analytics` and `@vercel/speed-insights` (privacy-friendly, zero cookie banner required) + structured `console.error` server logs in Vercel Logs for action failures.

---

## 10. Deployment Topology & Environment Variables

### Environments
1. **Local Development:** `npm run dev` (`localhost:3000`) connected to a dev Supabase project (or local mock fallback when env vars are omitted).
2. **Preview Deployments:** Automatic Vercel Preview URL per Pull Request / branch push.
3. **Production:** Automatic deploy on `main` branch merge to Vercel Production with custom domain + automatic HTTPS.

### Required Environment Variables (`.env.example`)
```bash
# Public site metadata
NEXT_PUBLIC_SITE_URL=https://your-portfolio.vercel.app

# Supabase (Server-side mutations & public read)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Email Notification (Resend)
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=hello@zaidan.dev

# Optional: Distributed Rate Limiting (Upstash Redis)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```
