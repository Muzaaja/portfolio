# Muhammad Zaidan Rahman — Interactive Portfolio Website (Matte Evergreen Edition)

An interactive, story-driven personal portfolio website styled in **Option B: Matte Evergreen & Misty Alpine** (`#111C16` / `#14211A`, Sage `#A7D796`, Alpine Lake `#67B7C4`), featuring a **4-layer nature parallax hero**, **floating mascot pill navbar**, **3D frosted glass folders**, **interactive `PORTOFOLIO` aurora letter-portal**, **Polaroid scrapbook gallery**, **multi-page project case studies**, **CV previewer**, and a **live Supabase guestbook**.

---

## Single Source of Truth (Blueprint & Design)

All product, design, engineering, and launch artifacts live in `docs/blueprint/`:

| Stage | Artifact | Description |
| :--- | :--- | :--- |
| **1. Discovery** | [01-essence.md](./docs/blueprint/01-essence.md) | Product essence, competitive audit, principles, anti-goals, North Star |
| **2. Product Spec** | [02-prd.md](./docs/blueprint/02-prd.md) | P0 & shipped P1 scope, user journeys + edge cases, acceptance criteria (`F-01`–`F-15`), NFRs |
| **3. Design Contract** | [03-design-contract.md](./docs/blueprint/03-design-contract.md) | Option B Matte Evergreen tokens synced 1:1 with Figma, typography, 5-state component matrix |
| **4. Architecture** | [04-architecture.md](./docs/blueprint/04-architecture.md) | Stack comparison, ADRs, Mermaid system diagram, folder layout, Supabase SQL/RLS/Storage, Server Actions |
| **5. Build Plan** | [05-build-plan.md](./docs/blueprint/05-build-plan.md) | Verifiable vertical slices (`Slice 0` → `Slice 7`) with Definition of Done |
| **6A. QA Audit** | [06-qa-report.md](./docs/blueprint/06-qa-report.md) | 6-pillar production QA report & Ship verdict |
| **6B. Launch Runbook** | [07-launch-checklist.md](./docs/blueprint/07-launch-checklist.md) | Pre-publish, Vercel/Supabase deployment, smoke-test & rollback checklist |

### External & Legacy Links
- **Figma Design System (5 Pages):** [Portofolio Interaktif Modern](https://www.figma.com/design/j1Z3uQKmwD45jPZmgAbdKE)
- **UX Audit Report:** [ux-audit-2026-12-25-portfolio/report.md](./ux-audit-2026-12-25-portfolio/report.md)
- **Online PRD (Google Docs — Indonesian):** [PRD — Website Portofolio Interaktif Modern](https://docs.google.com/document/d/1fNgFf4XAJRo1JtxEXK-sPByQSTaFYyc-YTb6AI4r2Jk/edit)
- **Legacy Indonesian PRD Archive:** [PRD.md](./PRD.md)

---

## Local Setup & Scripts

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional locally — app falls back cleanly to demo/seed mode)
cp .env.example .env.local

# 3. Start local dev server
npm run dev
```

### Verification Commands
```bash
npm run typecheck   # TypeScript strict check (tsc --noEmit)
npm run lint        # Next.js ESLint (core-web-vitals + typescript)
npm test            # Node native unit tests for Zod validators & avatar rules
npm run build       # Production Next.js build (ISR + SSG)
```

---

## Tech Stack
- **Framework:** Next.js 15 (App Router, ISR + SSG, Server Actions) + TypeScript
- **Styling & Fonts:** Tailwind CSS v4 + Semantic CSS Variables + `next/font/google`
- **Motion:** Motion (Framer Motion) + GSAP ScrollTrigger + Lenis (desktop fine-pointer only)
- **Icons & Feedback:** Lucide React + Sonner
- **Backend & Storage:** Supabase (PostgreSQL + RLS + `guestbook-avatars` Storage) + Resend + Upstash Redis REST rate limiting (with in-memory fallback)
- **Hosting:** Vercel
