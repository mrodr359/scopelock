# ScopeLock — Week 1 Implementation

> The Proposal → Project bridge that ends scope creep forever.

**Status**: Week 1 Foundation & Onboarding (Dec 9-15, 2025)  
**Target**: Launch with first paying customer by January 13, 2025

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with Supabase + Stripe credentials

# Initialize git hooks
npm run prepare

# Start development server
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000).

## Week 1 Implementation

See **WEEK_1_GUIDE.md** for detailed task breakdown and timeline.

**Deliverable by EOW**: User can sign up → pay → land on dashboard with agency profile saved.

## Project Structure

```
scopelock/
├── app/              # Next.js 15 App Router (pages, layouts, routes)
├── components/       # Reusable UI components
├── lib/              # Shared utilities (date-fns, cn(), money helpers)
├── supabase/
│   ├── functions/    # Deno-based Edge Functions (TypeScript)
│   ├── migrations/   # PostgreSQL schema (UUIDv7, RLS)
│   └── seed.sql      # Development seed data
├── public/           # Static assets
├── tests/
│   ├── e2e/          # Playwright E2E tests
│   └── unit/         # Vitest unit tests
├── middleware.ts     # Auth redirect middleware
├── tsconfig.json     # Strict TypeScript
└── tailwind.config.ts
```

## Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Database**: Supabase (PostgreSQL + RLS)
- **Backend**: Supabase Edge Functions (Deno/TypeScript)
- **Payments**: Stripe Checkout + Webhooks
- **AI**: Claude 3.5 Sonnet
- **PDFs**: PandaDoc (primary) / React-PDF (fallback)
- **PM Tools**: Jira Cloud, Asana, Trello (REST APIs)
- **Testing**: Vitest (unit) + Playwright (E2E)

## Scripts

```bash
npm run dev          # Start dev server (Next.js + watchers)
npm run build        # Production build
npm run start        # Run production build
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm run type-check   # Check TypeScript
npm test             # Run Vitest
npm run test:ui      # Vitest with UI
npm run test:coverage # Coverage report
npm run e2e          # Run Playwright tests
```

## Roadmap & Specification

See [ROADMAP.md](./ROADMAP.md) and [SPEC.md](./SPEC.md) for current scope.

## Constitution

All engineers MUST read [CONSTITUTION.md](./CONSTITUTION.md) before writing code.

## Contributing

- Follow [Conventional Commits](https://www.conventionalcommits.org/)
- Write tests FIRST for auth, money, PM integrations, webhooks
- Refer to SPEC.md section in commit messages
- No features outside SPEC.md allowed until $20k MRR

---

**Launch Date**: January 13, 2025 (Week 5, EOW)
