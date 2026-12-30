# Tamias

Cash Flow Manager built with Next.js (App Router + Turbopack), TypeScript, Tailwind CSS, Prisma, and `next-intl`.

## Tech Stack

- **Framework:** Next.js (App Router, Turbopack), TypeScript (`strict: true`), Tailwind CSS v4
- **Architecture:** Feature-Sliced Design (FSD)
- **ORM & DB:** Prisma ORM + PostgreSQL (`@prisma/adapter-pg`)
- **State & Data:** TanStack Query, Zustand
- **i18n:** `next-intl` (`uk`, `en`)
- **Testing & Quality:** Vitest, ESLint, Prettier

## Project Structure (FSD)

```text
src/
├── app/         # Next.js App Router, layouts, pages, API routes, providers
├── widgets/     # Self-contained UI blocks
├── features/    # User interactions and scenarios
├── entities/    # Business entities
├── shared/      # Reusable UI, lib (prisma, cn, i18n), utilities
└── generated/   # Generated Prisma Client (gitignored)
messages/
├── uk/          # Ukrainian translations
└── en/          # English translations
```

## Getting Started

1. Copy environment variables and configure `DATABASE_URL`:

```bash
cp .env.example .env
```

2. Generate Prisma Client:

```bash
npm run db:generate
```

3. Run the development server:

```bash
npm run dev
```

## Scripts

- `npm run dev` — start Next.js dev server (Turbopack)
- `npm run build` — build for production
- `npm run typecheck` — run TypeScript type checking
- `npm run lint` — run ESLint
- `npm run format` / `npm run format:check` — format / check with Prettier
- `npm test` / `npm run test:watch` — run Vitest tests
- `npm run db:generate` — generate Prisma Client
- `npm run db:migrate` — run Prisma migrations
- `npm run db:studio` — open Prisma Studio
