# FinCouple Monorepo

FinCouple is a Progressive Web Application (PWA) designed to turn couple financial discipline into a shared, gamified, and living experience. Couples co-own a digital avatar whose appearance, mood, and environment dynamically reflect their joint financial health.

## 🚀 Repository Structure

The project is structured as a monorepo managed via Turborepo:

- **`apps/web`**: Next.js (App Router, PWA, dynamic avatar components)
- **`apps/api`**: NestJS backend API with Prisma ORM & PostgreSQL support
- **`packages/ui`**: Shared UI component library using Tailwind CSS and Framer Motion
- **`packages/avatar`**: Custom Canvas-based composite renderer and state machine logic
- **`packages/types`**: Shared Zod verification schemas and contract types
- **`scripts/asset-gen`**: Offline Gemini-powered asset generation scripts

---

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 18
- pnpm (configured in package.json)

### Installation

Install dependencies for all workspaces:

```bash
pnpm install
```

### Running Locally

To start both the Next.js frontend application and NestJS backend API in development mode concurrently:

```bash
pnpm dev
```

- **Frontend portal**: Running at [http://localhost:3000](http://localhost:3000) (falls back from port 3000 if in use)
- **Backend API**: Running at [http://localhost:4000](http://localhost:4000)

### Building for Production

Compile production bundles for all apps and packages:

```bash
pnpm build
```

---

## 🎨 Gamification & Avatar Engine

The avatar dynamically updates itself using a client-side vector composition engine:
- **Emergency Fund Coverage**: 30% weight
- **Budget Adherence**: 30% weight
- **Goal Velocity**: 20% weight
- **14-Day Engagement**: 20% weight

Transitions are designed to prevent anxiety, requiring 2 consecutive bad months to degrade expression, but improving instantly upon positive milestone achievements.
