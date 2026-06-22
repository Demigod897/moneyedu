# ClipCause — Project Context

> Mobile-first app (iOS, Android, and web from one Expo codebase) where users watch free
> educational clips, and their learning activity helps unlock donations for children's
> education. Donations are funded by corporate CSR budgets. **Users never pay or receive money.**

This file is the source of truth for every design and development decision. When in doubt,
follow the **Decision Framework** below. Prioritize **trust, legality, and simplicity** above
all else.

---

## Core Product

**What it does:** User watches a free educational clip → completes it → their activity
contributes to a monthly donation pool → pool is disbursed to verified NGOs funding children's
education.

**Core loop:** Browse → Watch → Complete → Feel Impact → Watch Next

**MVP goal:** Prove users will watch a *second* clip because their learning contributes to a cause.

---

## ⚠️ Legal Constraints (NON-NEGOTIABLE)

These rules exist to prevent lawsuits and regulatory action. **Violate none of them.**

1. **Never show per-clip monetary amounts** (e.g. "You generated ₹30"). The model is
   pool-based, not transactional. Use: **"You unlocked a donation!"**
2. **Never make individual beneficiary claims** (e.g. "You helped Priya get supplies").
   Unverifiable at user level. Use: **"Learners helped fund 500 school supply kits this month."**
3. **Never use the word "earn" anywhere in UI.** Users *generate* donations; they don't earn
   money. "Earn" triggers payment regulations.
4. **All impact framing is collective, not individual.** "Community Impact", not "Your Impact".
   Aggregate monthly numbers only.
5. **Every financial number shown must be auditable.** A Transparency page lists NGO partner
   names, disbursement dates, and an audit trail.
6. **NGO logos and partner names require written permission.** Do not use placeholder NGO
   branding.

---

## Decision Framework

When choosing between options, apply these priorities **in order**:

1. **User trust** — Does this build or erode trust that donations are real?
2. **Legal safety** — Does this comply with the non-negotiable constraints above?
3. **Core loop** — Does this help prove users will watch a second clip?
4. **Performance** — Does this work well on a ₹8,000 Android phone on 4G?
5. **Simplicity** — Is this the simplest solution that meets the need?

- If a feature doesn't serve priorities 1–3 → defer to Phase 2.
- If a design pattern doesn't serve priorities 4–5 → find a lighter alternative.

---

## MVP Scope

Build only what proves the core loop. Everything else is Phase 2.

### Tier 1 — Core Loop (build first)
1. **Splash** → auto-advance to signup.
2. **Sign Up / Login** → Google Sign-In only for MVP. No phone OTP.
3. **Home** → greeting, 1 featured clip card, "Continue Learning" (if applicable), clip grid,
   subtle community impact banner, bottom nav.
4. **Player** → video playback, single progress bar (video only — no donation counter),
   auto-advance on completion.
5. **Completion** → subtle celebration, "You unlocked a donation!", community impact stat,
   "Watch Next Clip" button.
6. **Explore** → category pills, clip grid. No search bar yet.

### Tier 2 — Trust Layer (build second)
7. **Community Impact Dashboard** → monthly aggregate stats, user's clip count (not money),
   "How it works" section, one NGO story.
8. **Transparency Page** → current pool total, NGO partners, last disbursement date. Publicly
   accessible.
9. **Profile (minimal)** → name, email, logout. No settings or history yet.

### Do NOT Build (Phase 2 or never)
No leaderboards. No referrals. No streaks. No push notifications. No bookmarks. No search.
No dark mode. No offline mode. No onboarding carousel. No interest selection. No share buttons.
No CMS. No admin panel.

### MVP Data Strategy
- 10–15 clips hardcoded as static data.
- Community impact numbers updated manually.
- One static NGO story.
- User progress saved to backend: `clipId`, `progress %`, `completed: boolean`.
- **No financial data stored per user.**

---

## Design System

### Colors
| Token | Hex | Use |
|---|---|---|
| Primary | `#1E3A5F` | deep navy — trust, focus |
| CTA | `#3B82F6` | electric blue — actions, links |
| Warmth accent | `#FF6B6B` | coral — donation moments, hearts |
| Success | `#14B8A6` | teal — completions |
| Background | `#F8FAFC` | off-white |
| Surface | `#FFFFFF` | white |
| Text primary | `#0F172A` | deep navy |
| Text secondary | `#64748B` | slate |

### Typography
- **Font:** Inter (modern, readable, performs well on mobile).
- **Scale:** 24px headings / 18px section headers / 16px body / 14px captions / 12px labels.
- **Weight:** Bold for headings, semibold for section headers, regular for body.

### Spacing & Shape
- Screen padding: **16px** horizontal.
- Section gaps: **24px** vertical.
- Card padding: **16px** internal.
- Border radius: **16px** cards · **12px** buttons · **20px** pills · **8px** progress bars.
- Button minimum height: **48px** (touch-target accessibility).

---

## Tone of Voice

- Warm but not sentimental.
- Clear but not corporate.
- Encouraging but not guilt-inducing.
- **Indian English:** "helps unlock" not "enables contribution." "Clips" not "content assets."
- Short sentences. Active voice. No jargon.

---

## Tech Stack (decided)

| Layer | Choice |
|---|---|
| App framework | **Expo (React Native) + Expo Router** — one codebase → iOS, Android, web (React Native Web) |
| Language | TypeScript, strict, no `any` |
| Styling | **NativeWind** (Tailwind syntax); design tokens live in `tailwind.config.js` + mirrored in `src/theme/tokens.ts` |
| Backend + Auth | **Supabase** — Postgres + Supabase Auth (Google Sign-In), Row-Level Security |
| Server state | **TanStack Query** (React Query) |
| Video | `<ClipPlayer source>` abstraction: YouTube (`react-native-youtube-iframe`) + HLS/MP4 from Cloudflare Stream/Mux (`expo-video`) |
| Images | `expo-image` (lazy load, caching, blurhash) |
| Fonts | Inter via `@expo-google-fonts/inter` |
| Web hosting | `expo export -p web` → static host (Vercel / Cloudflare Pages); the **public Transparency page** is a web route |
| Native delivery | EAS Build → TestFlight / Play internal testing for the pilot |

**Folder layout:** routes in `src/app/` (Expo Router), reusable UI in `src/components/`, logic/data in
`src/lib/` (supabase, auth, queryClient, progress) + `src/data/` (static clips, impact) + `src/theme/`.
Legal/data guardrails live in code (`src/data/impact.ts`, `src/lib/progress.ts`), not just docs.

**The screens (`src/app/`, `src/components/`) are built from Figma.** Map Figma tokens to the
NativeWind utilities (`bg-primary`, `text-accent`, `rounded-card`, `min-h-touch`) rather than
hardcoding hex/px; reconcile `tailwind.config.js` first if Figma values differ from the Design System.

---

## Engineering Standards

### Performance
- Mobile-first. Test on **390px** width.
- Target: **sub-2s first render on 4G** (and fast Time-to-Interactive on the web Transparency page).
- Lazy load images and video thumbnails with **`expo-image`**.
- Minimize JavaScript and re-renders. Keep heavy work off the UI thread.
- Video: YouTube embed **or** Cloudflare Stream/Mux (HLS) via the `<ClipPlayer>` abstraction.
  **No auto-play without a user gesture.**

### Accessibility
- All interactive elements: minimum **48px** touch target.
- All images: alt text. All form inputs: proper labels.
- Color contrast: **WCAG AA** minimum (4.5:1 for normal text).
- Support reduced-motion preferences.
- Full keyboard navigation for all interactive elements.

### Code Quality
- **TypeScript throughout. No `any` types.**
- Component-driven architecture — each screen composed of reusable components.
- Every component handles **loading, empty, error, and edge-case** states.
- Responsive via Flexbox (React Native). Avoid fixed widths; scale with the viewport.
- Style **only** with NativeWind utilities backed by `tailwind.config.js`. No inline hex/px for
  design-system values.

### State Management
- **Server state:** React Query / SWR with caching and revalidation.
- **Client state:** keep minimal. React Context for auth/theme; `useState` for local UI state.
- **No Redux for MVP** — overkill.

### Error Handling
- Every async operation: `try/catch` with a user-friendly fallback.
- Network failures: show cached data if available; retry button if not.
- Video playback errors: **"Playback interrupted. Your progress is saved."** + Retry.
- **Never show raw error messages to users.**

### Security
- Auth: Google Sign-In via **Supabase Auth**. Sessions persisted (AsyncStorage on native /
  localStorage on web), auto-refreshed.
- All data access guarded by **Supabase Row-Level Security** — users read/write only their own
  rows. **No public write paths.** Never ship the `service_role` key to the client.
- Input sanitization on all form fields.
- HTTPS only.

---

## Key Terms

- **Clip** — Free educational video, 5–20 min. Core content unit.
- **Unlock a donation** — What happens when a user completes a clip. Pool contribution, not a
  transaction.
- **Donation pool** — Aggregate CSR funds disbursed monthly to NGOs.
- **Community Impact** — Collective result. Never individual.
- **Section 8** — Nonprofit entity receiving/disbursing funds.
- **OPC** — For-profit entity owning the technology.
- **CSR** — Corporate Social Responsibility. Mandatory 2% spend by qualifying Indian companies.

---

## Project Status

- **Product:** ClipCause MVP
- **Stage:** Scaffold complete (Expo + NativeWind + Supabase + React Query; config, lib, static
  data, and design tokens in place, type-check + expo-doctor passing). **Screens/components not
  yet built — waiting on Figma.** The app won't boot until `src/app/` routes exist.
- **Target:** Prove the core loop with **50+ pilot users within 6 weeks**.
- **Primary market:** India, mobile-first, 18–35 age group.

---

_Apply all rules, constraints, and principles above to every design and development decision._
