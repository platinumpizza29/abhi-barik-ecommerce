# Repository Guidelines

## Project Structure & Module Organization
- Current repo is a blank slate; add code under a clear mono-repo style layout: `apps/web` (storefront), `apps/api` (backend), `packages/ui` (shared components), `packages/config` (lint/build configs), `packages/types` (contracts), `scripts` (one-off tooling), and `tests` (integration/e2e).
- Keep assets under `apps/web/public` and API fixtures under `apps/api/fixtures`. Track environment samples in `.env.example`; never commit real secrets.
- Model business domains explicitly (Catalog, Cart, Checkout, Orders, Users) and keep module boundaries narrow; shared logic lives in `packages/*`, not in app folders.

## Build, Test, and Development Commands
- Install dependencies from the repo root (`npm install` or `pnpm install` once a package manager is chosen).
- Recommended scripts to add and rely on:
  - `npm run dev:web` / `npm run dev:api` — start storefront and API in watch mode.
  - `npm run build` — produce production builds for all apps.
  - `npm test` — run unit/integration suites; keep it fast enough for pre-commit.
  - `npm run lint` / `npm run format` — enforce style via ESLint + Prettier.

## Coding Style & Naming Conventions
- Prefer TypeScript; use 2-space indentation and trailing commas; run Prettier on save.
- Components and classes use PascalCase, functions/variables use camelCase, directories/files use kebab-case (`cart-service.ts`).
- Keep APIs typed end-to-end (shared request/response types in `packages/types`); avoid `any`.
- One module per concern; avoid large files (>300 lines) by extracting helpers.

## Testing Guidelines
- Use Jest or Vitest for unit tests (`*.test.ts`) colocated with source; put cross-module integration or e2e tests in `tests/`.
- Target >80% coverage on core domains (cart math, pricing, promotions, payments). Add regression tests before fixing bugs.
- For e2e (Playwright/Cypress), seed deterministic fixtures and tag slow suites; run `npm test -- --watch` during development.

## Commit & Pull Request Guidelines
- Follow conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`). Keep scopes tight (`feat(cart): add promo stacking)` and commits logically atomic.
- PRs should include: purpose/summary, linked issue/ticket, screenshots or GIFs for UI changes, list of tests run, and call out breaking changes or migrations.
- Rebase before merge when possible; keep PRs small (ideally <400 LOC net changes) to simplify review.

## Security & Configuration Tips
- Never commit secrets; use `.env.local` for personal values and update `.env.example` whenever new vars are introduced.
- Restrict CORS/CSRF origins to known hosts; validate inputs server-side and escape user-generated content in UI.
- Run `npm audit`/`pnpm audit` periodically and pin dependencies with a lockfile; remove unused packages quickly.
