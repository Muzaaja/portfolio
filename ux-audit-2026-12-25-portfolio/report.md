---
type: ux-audit
date: 2026-12-25
product: Interactive Portfolio Website (Nocturnal Nature Dark Mode Edition)
journey: Recruiter & Visitor End-to-End Portfolio Discovery -> Contact / Guestbook
platform: desktop-web, mobile-web
screens: 5
findings-critical: 0
findings-major: 2
findings-minor: 3
findings-cosmetic: 1
---

# UX Audit — Interactive Portfolio Website

## Executive Summary
The Figma design (`j1Z3uQKmwD45jPZmgAbdKE`) establishes a strong, memorable narrative structure with clear project links (`Live Demo`, `GitHub`, `Details`) and clean responsive grids (`390px` & `834px`). However, evaluating the rendered screens against Nielsen, WCAG 2.1, Gestalt, and Fogg B=MAP reveals **2 Major (S3)** and **3 Minor (S2)** issues that directly impact recruiter speed, form accessibility, and cross-screen dark-mode continuity.

**Top 3 Fixes (Applied Immediately in Figma & Design Contract):**
1. **`[S3]` `F-01`:** Add visible `<label>` elements above every Contact and Guestbook input (`WCAG 3.3.2`, `FORM-FRICTION`).
2. **`[S3]` `F-02`:** Replace the jarring dark-to-bright-white polarity shift with a cohesive **Nocturnal Nature Dark Mode** (`#040B08` Deep Forest Obsidian → `#071411` Deep Pine Mist, Emerald `#10B981`/`#34D399` + Lake Blue `#0EA5E9`/`#38BDF8`) across all 5 pages (`Nielsen #4`, `PATTERN-DRIFT`).
3. **`[S2]` `F-03`:** Place a primary CTA (`Explore Projects ↗`) + secondary CTA (`Preview CV`) directly in the Hero above the fold (`Fogg B=MAP Prompt`, `Fitts's Law`).

---

## Scope & Method
- **Goal evaluated:** A first-time recruiter, client, or peer developer evaluates the owner's craft and projects, then converts via Live Demo/GitHub, CV preview, Contact form, or Live Guestbook.
- **User type / platform:** First-time & returning visitors · Desktop Web (`1440px`), Tablet (`834px`), Mobile Web (`390px`).
- **Screens Audited:**
  | Step | Figma Page | Screen |
  | :--- | :--- | :--- |
  | 1 | `01 · Foundations & Components` | Design Tokens & Component Library |
  | 2 | `02 · Desktop Landing (1440px)` | Full Landing Journey (Hero → Footer) |
  | 3 | `03 · Project Detail (/project/[slug])` | Case Study Detail View |
  | 4 | `04 · Projects Archive & Modals` | `/projects` Archive + CV / Lightbox / Legal Modals |
  | 5 | `05 · Responsive (Mobile 390px & Tablet 834px)` | Mobile Landing & Tablet Zero-Clipping Audit |
- **Frameworks applied:** Nielsen's 10 Heuristics, Shneiderman's 8 Golden Rules, Bastien & Scapin, Fitts's Law, Hick's Law, Peak-End Rule, Fogg B=MAP, Cialdini, Gestalt, Norman, Tognazzini, WCAG 2.1 (static subset), Content Design Heuristics.
- **Not assessable from static screens:** Keyboard focus order, screen-reader announcements, live scroll parallax smoothness (60fps), `prefers-reduced-motion` runtime fallback, API submission latency.

---

## Findings Overview

| ID | Sev | Screen | Check | Finding | Heuristics |
| :--- | :---: | :--- | :--- | :--- | :--- |
| `F-01` | **3 (Major)** | Desktop Landing (`06 / Contact`) | `FORM-FRICTION` | Contact & Guestbook inputs rely on placeholder-only labels | WCAG 3.3.2, Nielsen #6, B&S: Guidance |
| `F-02` | **3 (Major)** | Desktop Landing → Project Detail | `PATTERN-DRIFT` | Abrupt shift from dark hero to stark `#F3F4F6` light mode then back to dark on Detail breaks dark-mode continuity | Nielsen #4, WCAG 3.2.4, Gestalt: Figure/Ground |
| `F-03` | **2 (Minor)** | Desktop & Mobile Hero | `CTA-AMBIGUITY` | Hero lacks a primary action button above the fold (only passive scroll cue) | Fogg B=MAP (Prompt), Fitts's Law |
| `F-04` | **2 (Minor)** | Desktop About & Portal | `CONTRAST-FAIL` | Inactive timeline cards (`45%` opacity) and portal subtitle sit borderline on contrast *(verify with contrast checker)* | WCAG 1.4.3, Tog: Readability |
| `F-05` | **2 (Minor)** | Desktop Contact & Guestbook | `STATE-GAP` / `TRUST-GAP` | Missing explicit privacy/response reassurance and file-format helper text near inputs | Nielsen #1, Shneiderman #3, Content #7 |
| `F-06` | **1 (Cosmetic)** | Mobile & Tablet Cards | `HIERARCHY-FLAT` | Mobile/tablet project thumbnails use flat solid fills without category chips | Norman: Signifiers, Nielsen #4 |

---

## Detailed Findings & Remediation

### `[S3]` `F-01` · Placeholder-Only Form Inputs
- **Check:** `FORM-FRICTION` · **Heuristics:** WCAG 3.3.2, Nielsen #6 (Recognition over recall), B&S: Guidance
- **Evidence:** In `06 / Contact Hub & Live Supabase Guestbook`, fields display `"Nama Anda"`, `"Email Anda"`, `"Nama kamu..."` inside the input box with no persistent `<label>` above.
- **Impact on goal:** Users lose field context once typing begins, increasing errors and form abandonment.
- **Recommendation:** Add persistent visible labels (`Nama Lengkap`, `Email`, `Pesan`, `Nama`, `Komentar`) above each field using our `InputField` component. · **Effort:** S (Fixed in Figma)

### `[S3]` `F-02` · Dark-to-White Polarity Break vs Nocturnal Nature Dark Mode
- **Check:** `PATTERN-DRIFT` · **Heuristics:** Nielsen #4 (Consistency), WCAG 3.2.4, Gestalt: Figure/Ground
- **Evidence:** Landing transitions from `#030712` dark prologue to bright `#F3F4F6`/`#FFFFFF`, whereas `/project/[slug]` returns to `#030712`.
- **Impact on goal:** Creates visual glare for dark-mode visitors and dilutes the requested fresh **green + blue + black nocturnal nature** identity.
- **Recommendation:** Unify all 5 pages in **Nocturnal Nature Dark Mode**: Deep Forest Obsidian (`#040B08`) → Emerald-Blue Bioluminescent Portal → Deep Pine Mist (`#071411` / `#0B1E18`), with Fresh Emerald (`#10B981` / `#34D399`) and Lake Blue (`#0EA5E9` / `#38BDF8`) accents. · **Effort:** M (Fixed in Figma & Design Contract)

### `[S2]` `F-03` · Missing Above-the-Fold Primary CTA in Hero
- **Check:** `CTA-AMBIGUITY` · **Heuristics:** Fogg B=MAP (Prompt), Fitts's Law
- **Evidence:** `01 / Hero` displays only `"Scroll to enter the story ↓"` without an actionable button.
- **Impact on goal:** Time-constrained recruiters must scroll before seeing a direct path to Projects or CV.
- **Recommendation:** Add primary `Explore Projects ↗` + secondary `Preview CV` buttons inside the Hero above the scroll cue. · **Effort:** S (Fixed in Figma)

### `[S2]` `F-04` · Borderline Contrast on Inactive Timelines & Portal Subtitle
- **Check:** `CONTRAST-FAIL` · **Heuristics:** WCAG 1.4.3, Tog: Readability
- **Evidence:** Inactive Education/Experience items render at `opacity: 0.45`, dimming secondary metadata.
- **Impact on goal:** Reduces scanability of past experience for recruiters on bright screens.
- **Recommendation:** Raise inactive item opacity to `0.78` and use `#94B3A8` muted sage text (`>= 7.5:1` contrast on `#0A1713`). · **Effort:** S (Fixed in Figma)

### `[S2]` `F-05` · Missing Trust Microcopy & Upload Helper Text
- **Check:** `TRUST-GAP` / `STATE-GAP` · **Heuristics:** Nielsen #1, Content #7 (Honest microcopy)
- **Evidence:** Contact form and Guestbook avatar upload lack concise helper/privacy text.
- **Recommendation:** Add `"Balasan < 24 jam · Email aman & tidak dibagikan"` below submit and `"JPG/PNG/WebP · Maks 2MB"` beside avatar upload. · **Effort:** S (Fixed in Figma)

### `[S1]` `F-06` · Flat Thumbnail Fills on Mobile/Tablet Preview
- **Check:** `HIERARCHY-FLAT` · **Heuristics:** Norman: Signifiers, Nielsen #4
- **Evidence:** `05 · Responsive` project card thumbnails are flat rectangles without gradients or category chips.
- **Recommendation:** Apply emerald-teal and ocean-blue gradients + category chips matching Desktop cards. · **Effort:** S (Fixed in Figma)

---

## Journey-Level Diagnosis (Fogg B=MAP & Peak-End)
- **Motivation:** High — driven by atmospheric nature hero, mascot charm, and interactive 3D folders.
- **Ability:** Strong after `F-01` and `F-03` fixes — direct CTAs in Hero, Live Demo/GitHub on cards, 1-click Copy Email, and zero clipping at `390px`/`834px`.
- **Prompt:** Strengthened by adding above-the-fold Hero CTA (`F-03`) and clear availability status (`Open for Projects · Replies <24h`).
- **Peak-End Rule:** Peak = `PORTOFOLIO` Bioluminescent Emerald-Blue Letter-Portal & 3D Glass Folders; End = Live Guestbook community wall + clean Editorial Footer with `Back to Top ↑`.

---

## What Works (Keep)
- **`[P-01]` Cohesive Interactive Metaphors:** 4-layer mountain parallax, ghost mascot navbar, 3D glass folders, and letter-portal create memorable differentiation (*Norman: Conceptual Model*).
- **`[P-02]` Recruiter-First Project Actions:** Every project card exposes `Live Demo ↗`, `GitHub ↗`, and `Details →` (*Nielsen #7: Efficiency*).
- **`[P-03]` Zero-Clipping Responsive Proof:** Both `390px` Mobile and `834px` Tablet layouts prevent overflow and title truncation (*B&S: Legibility*).
- **`[P-04]` Built-in Social Proof:** Live Guestbook (`186 Komentar`) reinforces credibility right next to the Contact form (*Cialdini: Social Proof*).
