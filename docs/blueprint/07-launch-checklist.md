# 07 — Publish, Smoke Test & Rollback Checklist (Stage 6B)

Actionable runbook to deploy **Muhammad Zaidan Rahman — Interactive Portfolio** to **Vercel + Supabase + Resend** and verify production readiness.

---

## 1. Pre-Publish Setup (Supabase & Resend)

- [ ] **Create Production Supabase Project** and open the **SQL Editor**.
- [ ] **Run Migration:** Execute [`supabase/migrations/001_init.sql`](../../supabase/migrations/001_init.sql) to create:
  - `public.guestbook_comments` + index + RLS (`Public read guestbook`)
  - `public.contact_messages` + RLS (private — server-side service role only)
  - `storage.buckets` entry `guestbook-avatars` (public read, 2MB cap, JPG/PNG/WebP) + storage read policy
- [ ] **Verify RLS:** Confirm in Supabase Dashboard → *Authentication → Policies* that `contact_messages` has **no** public `SELECT` or `INSERT` policies.
- [ ] **Configure Resend:** Create a Resend API key and verify your sender domain (or use `onboarding@resend.dev` for initial testing).
- [ ] *(Recommended for high traffic)* **Configure Upstash Redis:** Provision a free Upstash Redis DB so `src/lib/rate-limit.ts` enforces distributed rate limiting across Vercel Serverless instances.

---

## 2. Environment Variables (Vercel Project Settings)

Set the following in **Vercel → Project Settings → Environment Variables** (Production & Preview):

| Variable | Scope | Required | Notes |
| :--- | :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Production | Yes | Full canonical URL, e.g. `https://zaidan-portfolio.vercel.app` (used by `sitemap.ts`, `robots.ts`, OpenGraph) |
| `NEXT_PUBLIC_SUPABASE_URL` | Prod & Preview | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Prod & Preview | Yes | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Prod & Preview | Yes | **Secret** — never prefix with `NEXT_PUBLIC_` |
| `RESEND_API_KEY` | Production | Optional | Enables instant email notifications on Contact form submit |
| `CONTACT_TO_EMAIL` | Production | Optional | Owner inbox (defaults to `muh.zaidan.rahman@gmail.com`) |
| `UPSTASH_REDIS_REST_URL` | Production | Optional | Enables distributed rate limiting across serverless instances |
| `UPSTASH_REDIS_REST_TOKEN` | Production | Optional | Secret token for Upstash REST API |

---

## 3. Domain, SSL & Routing

- [ ] Connect Git repository to Vercel (Framework Preset: **Next.js**, Install: `npm install`, Build: `npm run build`).
- [ ] Attach custom domain (if applicable) and verify automatic HTTPS/SSL certificate provisioning.
- [ ] Verify `/sitemap.xml`, `/robots.txt`, and a non-existent route (e.g. `/does-not-exist`) returning the branded `404` page.

---

## 4. Post-Deploy 5-Minute Smoke Test (On Live URL)

Run these checks immediately after the first Production deployment goes live:

1. **Core Rendering & Responsive Check:**
   - [ ] Open `/` on Desktop (`1440px`), Tablet (`834px`), and Mobile (`390px`) — confirm 0 horizontal scrollbars, 0 console errors, and crisp `Bricolage Grotesque` / `Plus Jakarta Sans` / `JetBrains Mono` fonts.
2. **Interactive Journey:**
   - [ ] Hover/click About portrait to toggle Alter-Ego Easter Egg.
   - [ ] Click a 3D Glass Folder (`Projects` / `Certificates & Roles` / `Honors & Delivery`) and click `Explore All` → verifies smooth scroll + tab switch.
   - [ ] Select a letter in `PORTOFOLIO` Letter-Portal via click and keyboard arrows.
   - [ ] Open `/projects`, test search/category filter, and open a `/project/[slug]` case study page.
   - [ ] Click `Preview CV` in Hero/About and verify modal zoom + download/print action.
3. **Live Dynamic Persistence (Supabase + Resend):**
   - [ ] Submit a test comment in **Live Guestbook** with an image avatar (`<= 2MB` JPG/PNG/WebP) → refresh page after 60s (or immediately via `revalidatePath`) and verify it persists from Supabase.
   - [ ] Attempt uploading a `> 2MB` file or invalid file type → confirm rejection toast.
   - [ ] Submit a test message in **Hubungi Saya** → confirm row appears in `public.contact_messages` and email arrives via Resend.
   - [ ] Click `Copy Email` → confirm clipboard copy + toast notification.
4. **Performance & Security Headers:**
   - [ ] Inspect response headers in DevTools Network tab (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`).
   - [ ] Run Lighthouse on Desktop & Mobile.

---

## 5. Rollback Plan (< 5 Minutes)

If a deployment introduces a regression in production:

1. **Instant Application Rollback (Vercel — ~30 seconds):**
   - Open **Vercel Dashboard → Deployments** → locate the last known-good Production deployment → click **`⋯` → Promote to Production** (instant atomic rollback, zero rebuild wait).
2. **Code Rollback (Git):**
   - Run `git revert <bad-commit-sha>` and push to `main` so future deploys stay clean.
3. **Database / Moderation Rollback (Supabase):**
   - `001_init.sql` is additive (`IF NOT EXISTS` / `ON CONFLICT`). To remove abusive guestbook entries or spam without downtime, delete rows directly in **Supabase Table Editor → `guestbook_comments`** and purge the corresponding object in **Storage → `guestbook-avatars`**.
4. **Incident Degrade Mode:**
   - If Supabase or Resend experiences an outage, the portfolio remains 100% online with automatic fallback to static SSG/ISR content and seed guestbook display; visitors can still copy email directly.
