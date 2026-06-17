# FinCouple

> "Make money conversations between couples feel like a shared game — not a monthly confrontation."

FinCouple is a mobile-first Progressive Web Application (PWA) that turns joint financial management into a shared, gamified experience. Couples co-own a living digital avatar whose appearance, mood, and environment dynamically reflect their combined financial health — drawing mechanics from Duolingo (streak system, XP rewards), POU (avatar nurturing and degradation), and SushApp (warm illustrated UI).

---

## Table of Contents

- [Overview](#overview)
- [Target Users](#target-users)
- [Core Features](#core-features)
- [Avatar & Gamification Engine](#avatar--gamification-engine)
- [Tech Stack](#tech-stack)
- [Monorepo Structure](#monorepo-structure)
- [Getting Started](#getting-started)
- [AI Asset Generation Pipeline](#ai-asset-generation-pipeline)
- [Development Orchestration](#development-orchestration)
- [Testing](#testing)
- [Deployment](#deployment)

---

## Overview

FinCouple was originally derived from the *Plano de Inteligência Financeira* (UFPE/CIn) built for a dual-income couple in Recife with a combined income of R$18,000/month and a 5-year home purchase goal. The product generalizes that plan into a reusable PWA for any couple.

**Design DNA:**

| Inspiration | Mechanic borrowed |
|---|---|
| Duolingo | Streak counter, XP rewards, celebratory animations, learning nudges |
| POU | Avatar degrades or thrives based on direct care; responds to taps with financial tips |
| SushApp | Warm illustration style, card-based mobile-first UI, playful onboarding |

**Visual Identity:**
- Primary: Deep Violet `#7C3AED` / Warm Amber `#D97706` accents on white
- Typography: Nunito (display/headings) + Inter (body)
- Avatar: 2D flat illustration, layered SVG/PNG composited client-side
- Tone: Encouraging, never punitive — successes are loud, regressions are quiet and supportive

---

## Target Users

### Primary — The Casal Fernandes Archetype
- **Maria (The Engaged Partner, 28–38):** Manages household finances alone using complex spreadsheets. Frustrated by invisible cognitive load and lack of shared accountability.
- **Pedro (The Passive Partner, 28–38):** Earns well but disengaged from planning. Willing to participate but lacks an intuitive entry point — traditional finance tools feel like homework.

### Secondary — The Novice Couple
- Young couples (22–28) starting their first shared budget, with zero prior financial planning experience. The app serves as their first structured saving tool.

### Out of Scope (MVP)
- Single users
- Multi-child family budgeting
- Investment portfolio management (planned Phase 2+)
- Business or freelancer income tracking

---

## Core Features

### Couple Onboarding
1. Partner A registers, creates a couple account, and generates a shareable invite link for Partner B.
2. Both partners independently fill in income, fixed expenses, current savings, and their primary goal.
3. If conflicting fixed expense totals are entered, the system displays the discrepancy neutrally for mutual resolution (no auto-merging).
4. Both partners jointly customize the starting avatar: archetype, name, and skin tone.

### Shared Dashboard
- **Living Avatar (center):** Animates in real-time based on financial metrics. Subtle glow indicates simultaneous co-presence (via Supabase Realtime).
- **Three KPI Cards:** Emergency Fund %, Monthly Budget %, Goal Countdown (months).
- **Next Action Banner:** A single context-specific recommended action.
- **Streak Counter:** Consecutive months both partners have completed the Monthly Review.

### Budget Tracker
- Pre-defined categories: Fixed, Food, Lifestyle, Each (personal allowance), Investment.
- **Privacy Boundary:** `Each` category details are private — neither partner can see the other's itemized personal spending, only the total vs. budget.
- Both partners log expenses independently with author metadata displayed.
- **Duplicate Detection:** Flags matching merchant + amount + day, prompting confirmation.
- Month-end: roll over unspent funds, move to savings, or split equally.
- Investment and Emergency Fund categories displayed at the top to reinforce "pay yourself first."

### Goal Tracker
- Curated goal types: Emergency Fund, Home Down Payment, Debt Payoff, Custom.
- **Projection Engine:** Progress bar showing projected completion date based on current monthly contribution velocity.
- **Scenario Simulator:** Interactive slider — "What if we save R$500 more/month?"
- **Milestones:** Triggers avatar evolution and confetti animations at 25%, 50%, 75%, and 100%.

### Monthly Review Module
- A structured 20-minute joint session generating a monthly summary (income vs. expenses, savings delta, avatar state evolution).
- Three rotating reflection prompts for joint discussion.
- One-tap screen to adjust budgets for the upcoming month.
- Streak increments only when both partners confirm. Supports async submission — Partner B must complete within 24 hours of Partner A.

### 48-Hour Impulse Control
- Couples set a configurable price threshold (default R$300).
- Expenses above the threshold prompt: "Planned or Impulse?" Impulse purchases enter a 48-hour pending state.
- If the purchase is not confirmed after 48 hours, it is cancelled and the amount is added to a gamified "Impulse Savings" counter.

---

## Avatar & Gamification Engine

### Layer Architecture
The avatar is a deterministic, layered vector system composited entirely client-side (no runtime generative overhead). Layers are drawn back-to-front:

| Order | Layer | Description |
|---|---|---|
| 1 | Environment | Background scene (5 tiers based on financial health score) |
| 2 | Base | Skin tone + body structure (selected at onboarding) |
| 3 | Outfit | Gear tier: Starter → Casual → Comfortable → Thriving (unlocked via milestones) |
| 4 | Expressions | 7 states: Thriving, Stable, Stressed, Recovering, Celebrating, Waiting, Incomplete |
| 5 | Companion | A small plant or pet whose size and health track the Emergency Fund coverage ratio |

### State Machine Scoring
The avatar's expression state is determined by a weighted score calculated from four metrics:

```
Score = (Emergency Fund Coverage / 6 months) × 0.30
      + (Budget Adherence 0.0–1.0)             × 0.30
      + (Goal Contribution Velocity 0.0–1.0)   × 0.20
      + (14-Day Engagement Score 0.0–1.0)       × 0.20
```

Score thresholds map to states:

| Score Range | Avatar State |
|---|---|
| ≥ 0.80 | `thriving` |
| ≥ 0.60 | `stable` |
| ≥ 0.40 | `recovering` |
| ≥ 0.20 | `stressed` |
| < 0.20 | `incomplete` |

**Degradation rule:** The avatar degrades to `stressed` or `incomplete` only after **2 consecutive bad months**, preventing anxiety on a single rough month. Upgrades on milestone events (`celebrating`) happen immediately.

Special override states:
- `celebrating` — triggered instantly by any milestone event (25%/50%/75%/100% goal completion)
- `waiting` — triggered when the system is waiting for a partner action

The implementation lives in `packages/avatar/src/stateMachine.ts` and `packages/avatar/src/compositor.ts`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router, PWA, Service Worker) + React 19 |
| Backend | NestJS 11 + Prisma ORM |
| Database | PostgreSQL (hosted on Railway) |
| Real-time | Supabase Realtime (live budget updates + co-presence indicator) |
| Authentication | Supabase Auth (Magic Link) |
| UI Library | Tailwind CSS v4 + shadcn/ui + Framer Motion |
| Avatar Engine | HTML Canvas (client-side compositor) |
| Asset Generation | Google Imagen API (offline, pre-rendered) |
| Monorepo | Turborepo + pnpm workspaces |
| Testing | Vitest (unit/component) + Playwright (E2E) |
| Frontend Hosting | Vercel |
| API Hosting | Railway |

### Database Schema (Prisma Models)
- `User` — id, email, name, avatarName, skinTone, role (`PARTNER_A` / `PARTNER_B`), coupleId
- `Couple` — id, shareableCode, inviteExpiresAt
- `BudgetEntry` — id, category (`FIXED` / `FOOD` / `LIFESTYLE` / `EACH` / `INVESTMENT`), amount, merchant, loggedByUserId, date, isPrivate, coupleId
- `SavingsGoal` — id, type (`EMERGENCY_FUND` / `HOME_DOWN_PAYMENT` / `DEBT_PAYOFF` / `CUSTOM`), targetAmount, currentAmount, projectedCompletionDate, monthlyContribution, coupleId
- `MonthlyReview` — id, month, year, partnerACompleted, partnerBCompleted, reflectionsJson, coupleId
- `ImpulsePause` — id, amount, merchant, status (`PENDING` / `CANCELLED` / `CONFIRMED`), expiresAt, coupleId

---

## Monorepo Structure

```
fincouple/
├── apps/
│   ├── web/                  # Next.js PWA (App Router)
│   │   ├── next.config.ts
│   │   ├── vercel.json
│   │   ├── playwright.config.ts
│   │   └── vitest.config.ts
│   └── api/                  # NestJS backend
│       ├── nest-cli.json
│       └── railway.json
├── packages/
│   ├── ui/                   # Shared component library
│   │   ├── src/
│   │   │   ├── components/   # Card, Button, Input, Modal, Slider, animations
│   │   │   └── index.tsx
│   │   └── tailwind.config.js
│   ├── avatar/               # Canvas compositor + state machine
│   │   └── src/
│   │       ├── compositor.ts # AvatarCompositor class (HTML Canvas layer renderer)
│   │       ├── stateMachine.ts # Weighted scoring + state transition logic
│   │       └── index.ts
│   └── types/                # Shared Zod schemas + TypeScript contracts
├── scripts/
│   └── asset-gen/
│       ├── generate.ts       # Offline Gemini/Imagen asset generation pipeline
│       └── prompts.json      # Prompt templates per avatar layer/state
├── turbo.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── orchestrate.sh            # AI agent orchestration script
└── PRD.md                    # Full Product Requirements Document
```

---

## Getting Started

### Prerequisites
- Node.js >= 18
- pnpm 9.1.0 (`npm install -g pnpm`)

### Installation

```bash
pnpm install
```

### Running Locally

```bash
pnpm dev
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:4000`

### Building for Production

```bash
pnpm build
```

### Linting & Formatting

```bash
pnpm lint
pnpm format
```

---

## AI Asset Generation Pipeline

All avatar graphics are pre-rendered offline using Google's **Imagen API** (via Gemini) and committed to the repository. This avoids any runtime generative overhead in production.

### Setup

Set your Gemini API key:

```bash
export GEMINI_API_KEY=your_key_here
```

Run the generation pipeline:

```bash
cd scripts/asset-gen
npx ts-node generate.ts
```

### What it does
1. Reads prompt templates from `scripts/asset-gen/prompts.json` (organized by `category → state`)
2. Calls the Imagen API for each combination with rate limiting (max 2 requests/sec) and exponential backoff on 429 errors
3. Outputs PNG files to `assets/{category}/{state}.png`
4. Writes `assets/manifest.json` — a flat map from state keys to asset paths consumed by `AvatarCompositor`

### Fallback behavior
If `GEMINI_API_KEY` is not set or the API is unavailable, the pipeline generates 1×1 pixel placeholder PNGs so the compositor can run without real assets during development.

### Prompt templates

| Layer | Example prompt |
|---|---|
| Base character | `"Flat 2D cartoon character, front-facing, neutral expression, {skin_tone} skin, rounded shapes, clean outlines, white background, no gradients, Duolingo-inspired art style, 512x512"` |
| Environment (stressed) | `"Cozy but cluttered small apartment interior, warm amber tones, slight chaos, illustrated background scene, no characters, flat style"` |
| Environment (thriving) | `"Bright modern apartment, large window, plants, golden hour light, illustrated background scene, no characters, uplifting mood, flat style"` |

Output resolutions: 512px and 1024px PNGs for character layers; 1920×1080px for environment backgrounds.

---

## Development Orchestration

`orchestrate.sh` is a shell script that drives the full build of FinCouple by dispatching prompts to AI coding agents (`agy` or `gemini` CLI). It mirrors the 8-phase development plan defined in the PRD.

```bash
./orchestrate.sh
```

### Phase pipeline

| Phase | Persona | Responsibility | Execution |
|---|---|---|---|
| 1 | Lead Architect | Monorepo scaffold, Turborepo config, TypeScript paths | Sequential |
| 2 | Backend Engineer | Prisma schema, NestJS modules | Parallel (with 3, 4, 5) |
| 3 | DevOps & Asset Engineer | Asset generation script | Parallel (with 2, 4, 5) |
| 4 | Frontend UI Engineer | Tailwind config, shadcn components, Framer Motion | Parallel (with 2, 3, 5) |
| 5 | Core Game Developer | Canvas compositor, state machine | Parallel (with 2, 3, 4) |
| 6 | Product Engineer | Next.js views, Supabase integration, 48h timer | Sequential |
| 7 | QA Engineer | Vitest + Playwright test suites | Parallel (with 8) |
| 8 | Release Engineer | Vercel/Railway configs, PWA manifest, service worker | Parallel (with 7) |

Phase logs are written to `logs/phase{N}.log` for background tasks.

---

## Testing

### Unit & Component Tests (Vitest)

```bash
cd apps/web
pnpm test
```

Key test coverage areas:
- Onboarding flow: Partner A invites Partner B, conflict resolution for mismatched expense entries
- Budget tracker: logging, privacy masking of `Each` category for the other partner
- Avatar state machine: score calculation, degradation rule (2 consecutive bad months), milestone overrides

### End-to-End Tests (Playwright)

```bash
cd apps/web
pnpm exec playwright test
```

Core E2E flows:
- Full onboarding: registration → invite → reconciliation → avatar setup
- 48-Hour Impulse Control: time-mock 48 hours forward, assert cancellation increments Impulse Savings counter
- Monthly Review: async dual-partner confirmation with 24-hour window

---

## Deployment

### Frontend (Vercel)

Configured via `apps/web/vercel.json`. The Next.js app is deployed as a PWA with:
- Web App Manifest: `standalone` display, theme color `#7C3AED`
- Service Worker: offline caching of avatar assets + sync queue for offline expense logging

### Backend (Railway)

Configured via `apps/api/railway.json` and root `railway.json`. The NestJS API and PostgreSQL instance are co-deployed on Railway.

### Environment Variables

| Variable | Used by | Purpose |
|---|---|---|
| `DATABASE_URL` | `apps/api` | PostgreSQL connection string |
| `SUPABASE_URL` | `apps/web` | Supabase project URL |
| `SUPABASE_ANON_KEY` | `apps/web` | Supabase public anon key |
| `GEMINI_API_KEY` | `scripts/asset-gen` | Offline asset generation only |
