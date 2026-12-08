# AGENTS.md — WOOSTAY

## Project Identity

- **Project:** WOOSTAY
- **Client:** Coretix Solutions
- **Type:** Premium hospitality experience & hotel management platform (portfolio demonstration)
- **Root:** `D:\Coretix Projects\WOOSTAY`
- **Industry:** Luxury hotels, resorts and hospitality
- **Tagline:** Beyond the ordinary. Into the extraordinary.

## Hard Rules

1. Work only within `D:\Coretix Projects\WOOSTAY`.
2. Do not initialize Git, commit, push, or modify Git history.
3. Do not deploy or connect production services.
4. Do not purchase services or create external accounts.
5. All data is fictional demonstration data. No real customer data or credentials.
6. Payment and booking are simulated. Never collect real payment credentials.
7. Keep dependencies, DB files and project data isolated inside WOOSTAY.
8. Do not claim a check passed without actual command output.

## State Management

- `project_state.md` holds durable context and decisions. Never replace with only the latest report.
- `current_state.md` holds the complete execution report for the most recent execution. Reinitialize at start of each execution.
- `docs/DEVELOPMENT_LOG.md` is append-only.
- At the end of every execution, verify `project_state.md`, `current_state.md`, `docs/DEVELOPMENT_LOG.md`.

## Installed Skills

Skills live under `.agents/skills/`. All 1046 skills copied from `D:\insignia Tally invoice App\.agents\skills` and verified by file count (6276 files) and md5 checksums.

Discovery protocol: list directories, read SKILL.md frontmatter and "When to Use", apply only when triggers match, record applied skills.

## Conventions

- Documentation is Markdown in `docs/`.
- Brand colours: forest `#1f3a2e`, midnight `#0e1a2b`, ivory `#f5f1e8`, stone `#d9d2c5`, champagne `#c9a96e`.
- All data is fictional demonstration data.
- Prefer editing existing files over creating new ones.
- Run `npm run typecheck`, `npm run lint`, `npm run build` before reporting completion.

## Architecture

- Framework: Next.js 16.5.0 (App Router, Turbopack)
- React 19.3.1, strict TypeScript 5
- Tailwind CSS 4.3.3 with CSS-variable design tokens in `src/app/globals.css`
- Motion via `motion/react` (motion/react only, never framer-motion)
- lucide-react icons, recharts (not yet used), zod
- Seeded fictional data in `src/lib/data/`; mutable in-memory store in `src/lib/store.ts`
- Route groups: `(public)`, `(booking)`, `(guest)`, `(admin)`
- API routes under `src/app/api/`

## Commands

- `npm run dev` — start dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript
- `npm run format` / `npm run format:check` — Prettier

## Database Isolation

No database used. All demo data is seeded in TypeScript modules under `src/lib/data/` and mutated in an in-memory store (`src/lib/store.ts`) scoped to the project. No shared DB files.

## Portfolio Boundaries

WOOSTAY is a portfolio demonstration, not a production hotel business. Simulated booking/payment. No real credentials. No Git init. No deploy.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
