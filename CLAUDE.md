# LearnDaan — Project Context

> Mobile-first app (iOS, Android, and web from one Expo codebase) where watching free
> educational clips **triggers real donations** to children's education. Donations are funded by
> **corporate CSR budgets + ad/affiliate revenue** — **users never pay.**
>
> **Tagline:** "Learn free. Give real." · **Tone:** Warm, trustworthy, modern, minimal —
> *Duolingo meets Cred*. Gamified but not childish.

This file is the source of truth for every design and development decision. It reflects the
**v2 design brief (2026-07-10)**. When in doubt, follow the **Decision Framework**.

> **Naming:** the product/app is **LearnDaan**. The repo folder is historically `moneyedu/` and
> some files still reference the old name "ClipCause" — treat any "ClipCause" string as legacy to
> be renamed, not as intent.

---

## Core Product

**What it does:** User watches a free educational clip → passes a 1-question quiz gate → a
**donation is generated** (queued to a campaign, funded by a corporate/CSR sponsor + ad/affiliate
revenue) → the campaign bar ticks up → user watches the next clip.

**Core loop (the money-maker):** Home → Player (dual progress bar) → Quiz Gate → **Donation
Unlocked** ★ → *Watch Next Clip* → repeat.

**MVP goal:** prove the loop — users watch a *second* clip because their learning visibly triggers
a real donation.

---

## Financial & Legal Framing (v2) — READ BEFORE WRITING ANY MONEY UI

Per-user ₹ amounts **are shown** in v2 (this reverses the earlier pool-only model). Legality comes
from **wording + entity structure**, not from hiding numbers.

1. **Wording is strict. Never "earned" or "donated" in UI.** Use **"generated" / "queued" /
   "triggered" / "added"**. Users *generate/trigger* donations; they don't *earn* money.
2. **"Queued" vs "Confirmed."** Show **"queued"** until the batch transfer to the NGO is real; only
   then **"confirmed / received by NGO"**. Never say "Donated" before the transfer happens.
3. **Every ₹ links to something concrete** — "₹20 = reading-kit parts", never an abstract balance.
4. **Rewarded-ad wording:** "your ad view added ₹5" — **never "the advertiser donated"** unless
   contractually true. The user's **base donation is never at risk** from an ad.
5. **Sponsor acknowledgements are text-only** ("This campaign is funded by X's CSR initiative") —
   **no logo banners** (logo/banner styling creates ~18% GST liability).
6. **Ads never imply the advertiser made the donation** unless contractually true. Every paid
   placement carries a **"Sponsored"** label.
7. **NGO verified badges** ("Verified NGO · 80G Registered", emerald check) on every screen where
   an NGO is named. Real NGO/partner/brand names are used (Pratham, iTeach, Scaler, Skybags…).
8. **Fraud prevention protects the donation pool** (and is framed as trust, not friction): phone
   OTP (one person, one account), the quiz gate, and watch-integrity checks (≥80% watched, no
   tab-switch). No idle background watching accrues donations (see Player pause behavior).
9. **Entity split (never blur in copy or code):** the **tech company (OPC)** earns ad/affiliate
   revenue and owns the LearnDaan trademark + platform IP; **LearnDaan Foundation (Section 8)**
   holds/disburses donations. Money moves between them **only** as documented corporate donations
   with **80G** receipts. Rewarded-ad top-ups → tech co makes a periodic donation to the Foundation.
10. **Every financial number is auditable** — a public **ledger / Donor Dashboard** lists
    organisations, amounts, campaigns, and utilisation certificates.

---

## Decision Framework

Apply in order:

1. **User trust** — does this build or erode trust that donations are real?
2. **Legal-safe framing** — does it follow the Financial & Legal rules above (wording, entity
   split, GST-safe sponsor text, "Sponsored" labels)?
3. **Core loop** — does it help prove users watch a second clip?
4. **Performance** — does it work on a ₹8,000 Android phone on 4G?
5. **Simplicity** — is it the simplest solution that meets the need?

---

## Brand Foundation & Design System

### The one law: **amber = giving, teal = learning.** Never mix.
Every donation number, chip, and bar is **amber**. Every learning element is **teal**.

### Colors (tokens live in `tailwind.config.js` + `src/theme/tokens.ts`)
| Token | Hex | Use |
|---|---|---|
| Primary (teal) | `#0F766E` | trust, learning, brand, primary actions |
| Accent (amber) | `#F59E0B` | **giving** — every ₹, donation chips/bars |
| Success (emerald) | `#10B981` | donation confirmations, verified badges |
| Background | `#FAFAF9` | warm off-white |
| Surface | `#FFFFFF` | cards / sheets |
| Text primary | `#1C1917` | charcoal · **Text secondary** `#78716C` · **Border** `#E7E5E4` |

### Typography — EXACTLY FIVE SIZES, nothing outside this scale
- **Font:** Inter (Satoshi acceptable). Headings use Inter ExtraBold (800).
- **Scale (tokens `text-heading/section/body/caption/label`):**
  **24**/700 display · screen title · hero number — **18**/600 section heading — **15**/500-600
  body · card title — **13**/400 secondary text — **11**/500 caption · label.
- Emphasis comes from **weight or colour, never a new size.** The hero number and the screen
  title share the 24 tier; there is exactly one top-of-hierarchy element per screen.
- Line height 1.3–1.5 for body; tighter (1.1–1.2) for large display numbers.

### Shape & spacing — strict 8px grid
- **Spacing scale (the ONLY allowed values): 4 · 8 · 12 · 16 · 24 · 32 · 48.** No 7/10/15/20/etc.
  Numeric NativeWind utilities (`p-1`=4 … `p-12`=48) map to the grid; never a half-step
  (`p-1.5`, `gap-2.5`) or arbitrary `[13px]`. Every value lives in the token file.
- **Screen padding `px-screen` = 24** (both edges — text/controls never touch the edge; only
  full-bleed heroes/player/campaign go edge-to-edge). **Card padding 16.**
- **Vertical rhythm:** `mt-section` = **32** above a major section · **16** between cards in a
  section · **12** (`mb-3`) between a heading and its content (gap above a heading > gap below).
- **Radius:** Cards **16** (every card) · Buttons/Pills **999** (fully-rounded, brand choice —
  uniform everywhere) · Progress bars **8**.
- **Touch targets ≥ 44×44** (use `min-h-touch`/`hitSlop`); **≥ 8px** between interactive elements.
- Button min-height **48** · **Canvas:** 390 × 844 (iPhone 14/15 Pro).
- **Enforcement:** all spacing, type, colour, radius live in `tailwind.config.js` +
  `src/theme/tokens.ts`. If a value isn't a token, it must not appear in a component.

### The 13 design-system rules
1. Amber = giving, teal = learning. Never mix.
2. Never "earned" — use generated / triggered / queued / added.
3. "Queued" vs "Confirmed" — never "Donated" until the transfer is real.
4. Every ₹ links to something concrete.
5. **Celebration before commerce** — on Donation Unlocked the celebration renders first; the ad
   appears **below** it after a ~300ms stagger. Never simultaneous, never above.
6. **One ad per screen, ever.** No ad feeds, no stacked placements.
7. **Ads never block, precede, or interrupt learning** — no pre-roll, no interstitials; nothing on
   Player / Quiz / onboarding.
8. The ad never implies the advertiser donated unless contractually true; "Sponsored" on every paid
   placement.
9. Sponsor acknowledgements are **text-only** (GST).
10. Donor Dashboard position is **earned, never bought** — uniform typography, no logos, ranked
    purely by amount.
11. NGO verified badges wherever an NGO is named.
12. Primary CTA after any completion = **"Watch Next Clip"** — the loop is the product.
13. Affiliate commission disclosure is **visible** on the Course Unlock screen.

---

## Monetisation Model

Revenue flows to the **tech co (OPC)** unless noted; donations flow through the **Foundation**.

| # | Stream | How | Priority |
|---|---|---|---|
| 1 | **Educational-product display ads** | One ad on Donation Unlocked + native product cards in Library. AdMob baseline (category-blocked: no gambling/loans/junk-food/dating) + **direct brand deals** (stationery, school gear) at 3–5× CPM. | V1 |
| 2 | **Rewarded ad boosts** | Opt-in 30-sec ad → **+₹5** to the user's donation. Capped **3/day**. Base donation never at risk. | V1 |
| 3 | **Affiliate course-unlock** | Complete X partner clips → discount code → **15–30% commission** per enrolment (likely the biggest line). | V1.5 |
| 4 | **CSR campaign management** | Companies fund campaign bars via the Foundation; tech co may charge a platform/reporting fee. | V1 core |
| 5 | **In-kind product campaigns** | Brands pledge products (e.g. 100 school bags) instead of cash — campaign bar shown as a **product count**, not rupees. | V1 variant |
| 6 | **CSR SaaS dashboard** | Private company dashboard (live impact, utilisation certs, MCA-format reports). Public Donor Dashboard is its free teaser. | Yr 1 B2B |
| 7 | **Employee-giving product** | Company donates per employee clip completion (engagement spend, not CSR). Per-seat. | Yr 1 B2B |
| 8 | **Sponsored campaign naming** | Brand names a campaign; fee splits donation (Foundation) + management (tech co). | Later |
| 9 | **Verified certificates** | ₹99–199 optional cert after a track. Never gates the free loop. | Yr 2 |

### Ad surfaces & hard rules
| Surface | Format | Rule |
|---|---|---|
| **Donation Unlocked** (PRIMARY) | one display/product ad **below** the celebration | celebration owns the top; ad labelled + separated; "Watch Next Clip" visible without scrolling; one ad only |
| **Rewarded boost** (same screen) | opt-in 30-sec video → +₹5 | capped 3/day; base donation safe; "No thanks" always visible |
| **Library feed** | native product card, **1 per 6 clips** | amber border + "Sponsored"; product photo/brand/one-liner/"Shop"; never disguised as a clip |
| **Campaign detail** | sponsor acknowledgement | **text-only** (GST) |
| **Streak-break** | streak-saver rewarded ad | "Watch an ad to freeze your streak today" |

**Never:** ads on Player/Quiz/onboarding · pre-roll before clips · interstitials · ad adjacent to
the donation message implying the advertiser donated · ad rendered before/with the celebration.

---

## User Flow & Screen List

```
FIRST-TIME:  Splash → Phone OTP → Interest Picker → Meet Your NGO → Home
CORE LOOP:   Home → Player (dual bar) → Quiz Gate → DONATION UNLOCKED ★ → Watch Next → Player
EXPLORE:     Home → Library (search + product-ad cards ★) → Campaign Detail (sponsor line ★, cash OR in-kind)
             → Impact Dashboard → Donor Dashboard (Top Contributors ★sales-tool) → Leaderboard (V2) → Profile
AFFILIATE:   complete X partner clips → Course Unlock (affiliate link, 15–30% commission)
AD ★:        Donation Unlocked (display + boost) · Library (product cards) · Campaign Detail (text sponsor) · Streak-break
```

| # | Screen | Priority | Ad surface? |
|---|---|---|---|
| 1 | Splash / Welcome | V1 | — |
| 2 | Phone OTP | V1 | — |
| 3 | Interest Picker | V1 | — |
| 4 | Meet Your NGO | V1 | — |
| 5 | **Home** ⭐ | V1 | — |
| 6 | Library / Explore | V1 | ★ native product cards |
| 7 | **Clip Player** ⭐ | V1 | — protected, zero ads |
| 8 | Quiz Gate | V1 | — |
| 9 | **Donation Unlocked** ⭐ | V1 | ★ display ad + rewarded boost |
| 10 | Rewarded Ad Boost flow | V1 | ★ the ad |
| 11 | Campaign Detail (cash + in-kind) | V1 | ★ sponsor text |
| 12 | Impact Dashboard | V1 | — |
| 13 | Donor Dashboard (Top Contributors) | V1 | indirect (sales tool) |
| 14 | Course Unlock (affiliate) | V1.5 | ★ affiliate |
| 15 | Leaderboard | V2 | — |
| 16 | Profile & Settings | V2 | — |

⭐ = make-or-break; design/build first. The full per-screen AI design prompts live in the v2 brief
(pasted in chat 2026-07-10) — use them as the spec for each screen.

**Signature elements:** Home **Campaign Bar** hero (amber fill, shimmer, "₹X raised / ₹Y goal",
"you've added ₹Z") · Player **dual progress bar** (teal "learning" + amber "giving", synced) ·
Donation Unlocked celebration-then-ad · Quiz Gate (1 question, no skip/timer, wrong = "not this
time") · streaks (🔥 + 30-day heatmap) · Donor Dashboard (uniform plain-text, earned-not-bought).

---

## Tone of Voice
- Warm but not sentimental · clear but not corporate · encouraging but not guilt-inducing.
- **Indian English.** Short sentences, active voice, no jargon. No em dashes.

---

## Tech Stack (decided)

| Layer | Choice |
|---|---|
| App framework | **Expo (React Native) + Expo Router** → iOS, Android, web |
| Language | TypeScript, strict, no `any` |
| Styling | **NativeWind**; tokens in `tailwind.config.js` + mirrored in `src/theme/tokens.ts` |
| Backend + Auth | **Supabase** — Postgres + Auth + Row-Level Security |
| Auth methods | **Phone OTP + Google** (both). Phone OTP needs an SMS provider (Twilio/MSG91) — later phase; Google works now |
| Server state | **TanStack Query** |
| Video | `<ClipPlayer>` abstraction: YouTube (`react-native-youtube-iframe`) + HLS/MP4 (`expo-video`); supports `startAtFraction` resume + `paused` (anti-fraud pause) |
| Graphics | `react-native-svg` (progress rings), `expo-linear-gradient` (gradient heroes) |
| Images | `expo-image` · Fonts: Inter (incl. 800) via `@expo-google-fonts/inter` |
| Web hosting | `expo export -p web` → static host; public **ledger/transparency** is a web route |
| Native delivery | EAS Build → TestFlight / Play internal testing |

**Folder layout:** routes in `src/app/`, reusable UI in `src/components/`, logic/data in `src/lib/`
(supabase, auth, queryClient, progress) + `src/data/` (clips, impact) + `src/theme/`.

---

## Engineering Standards

- **Performance:** mobile-first, test at **390px**; sub-2s first render on 4G; lazy-load media; no
  auto-play without a user gesture.
- **Accessibility:** ≥48px touch targets; alt text; labelled inputs; WCAG AA contrast; respect
  reduced-motion; keyboard navigable.
- **Code quality:** TypeScript throughout, no `any`; component-driven; every component handles
  loading/empty/error/edge states; style **only** with NativeWind utilities backed by the config
  (no inline hex/px). Verify with `npm run typecheck` → `npm run lint` → `npx expo export -p web`.
- **State:** React Query for server state; React Context for auth; `useState` local. No Redux.
- **Error handling:** try/catch with friendly fallbacks; player error = "Playback interrupted. Your
  progress is saved." + Retry; **never show raw errors**.
- **Security:** Supabase RLS — users touch only their own rows; no public write paths; never ship
  the `service_role` key. **No financial data is written to a user's row** as a spendable balance —
  per-user ₹ shown in UI is derived from donation/campaign records, framed generated/queued.

---

## Key Terms
- **Clip** — free educational video (5–20 min), the content unit.
- **Generate / trigger a donation** — what completing a clip does (never "earn"/"donate").
- **Queued → Confirmed** — donation lifecycle; "queued" until the batch transfer, then "confirmed".
- **Campaign** — a sponsor-funded donation goal (cash or in-kind product count).
- **OPC** — tech company (ad/affiliate revenue, owns IP). **Section 8 / Foundation** — donations.
- **CSR** — corporate social responsibility (mandatory 2% spend by qualifying Indian companies).
- **80G / GST** — donation tax receipt / the reason sponsor acknowledgements stay text-only.

---

## Project Status

- **Product:** LearnDaan (formerly ClipCause), **v2 model adopted 2026-07-10**.
- **Reskin done (under the older pool-only model):** teal/amber/stone tokens, brand rename, and the
  **Home, Explore, Impact, Player** screens. These need **rework to v2** (per-user ₹, campaign bar
  + dual progress bar, streaks, real names, Donation Unlocked, ads). **Completion + Profile** and
  all v2-new screens (Interest Picker, Meet Your NGO, Donation Unlocked, Quiz Gate, Campaign
  Detail, Donor Dashboard, Course Unlock, Leaderboard, Rewarded Boost) are not yet built.
- **This doc pass (2026-07-10):** docs updated to v2; **no code changed yet** (user chose
  "docs first").
- **Stack health:** typecheck + lint + web export all clean as of the last code pass.
- **Target market:** India, mobile-first, 18–35.

---

_Apply all rules, constraints, and principles above to every design and development decision._
