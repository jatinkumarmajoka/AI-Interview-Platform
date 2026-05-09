# Kraflo AI Interview Platflom

Production-style AI interview preparation MVP built with Next.js, TypeScript, Gemini, and local free-usage gating.

## What Works

- Landing page inspired by the provided UI direction.
- Dashboard with session history, readiness metrics, weak areas, and resource widgets.
- New prep flow with company, role, JD, resume text, tech stack, target date, and interview type.
- Gemini-backed generation API at `/api/interview/generate`.
- Structured output validation using Zod.
- Fallback demo generation when `GEMINI_API_KEY` is not configured.
- Free usage cap of 4 generations stored locally for the MVP.
- Interview result studio with questions, ideal answers, coding challenge, roadmap, resources, and readiness score.
- Supporting pages: mock interview, coding practice, resume analyzer, resources, analytics, login, onboarding, settings.
- Light/dark theme toggle.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Gemini Setup

Create `.env.local`:

```bash
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-1.5-flash
```

If no key is present, the app uses a deterministic fallback session so the demo still works.

## Current Architecture

```txt
app/
  api/interview/generate
  dashboard
  new-prep
  interview/[id]
  mock-interview
  coding
  resume-analyzer
  resources
  analytics

components/
  app-shell
  marketing-nav
  theme
  ui

lib/
  gemini
  client-store
  demo-data
  types
```

## Production Next Steps

- Replace demo login with Clerk, Better Auth, or NextAuth.
- Move localStorage sessions into PostgreSQL + Prisma.
- Add PDF/DOCX parsing and private object storage.
- Add server-side per-user usage limits instead of client-only local MVP limits.
- Add Tavily/Firecrawl search pipeline after core generation quality is stable.
- Add Stripe only when the product is ready for subscription gating.
