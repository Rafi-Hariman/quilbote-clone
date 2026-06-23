# Testing — MatDash

## Description

Verification strategy, commands, and quality gates for MatDash.

## Important

- **There are no automated tests and no test runner configured.** `package.json` has no `test` script; no `*.test.*`/`*.spec.*` files exist; no Vitest/Jest/Testing Library is installed.
- The shipped `README.md` mentions `npm test` (CRA boilerplate) — **this does not work**. Ignore it.
- Quality is currently enforced only by **type-checking** (`tsc`) and **linting** (ESLint, zero warnings).

## Table of Contents

1. Verification Commands
2. Quality Gates
3. Current Coverage
4. Recommended Test Stack
5. Writing Tests (when added)

## Scope

How the project is verified. Dev-loop integration in `workflow.md`; CI in `operations/ci-cd.md`. Must not conflict with `foundation/architecture.md` (which records: Vite, no test runner).

## Goals

- State the real (non-test) verification commands.
- Recommend the smallest sensible test setup for a Vite + React + TS app.

## Non Goals

- Pretending tests exist.

## Verification Commands

| Command | What it verifies | Blocking? |
|---------|------------------|-----------|
| `npm run lint` | ESLint, `--max-warnings 0` | Yes (should be) |
| `npm run build` | `tsc` type-check + Vite build | Yes |
| `npm run dev` + manual exercise | Visual/routing smoke | Manual |
| `npm test` | **Does not exist** — ignore stale README | n/a |

## Quality Gates

Pre-merge minimum (today):
1. `npm run lint` — clean.
2. `npm run build` — succeeds (types pass).
3. Manual smoke of changed routes.

## Current Coverage

- Unit tests: **0**
- Integration tests: **0**
- E2E tests: **0**
- Type coverage: enforced via `strict` TS.

## Recommended Test Stack

For a Vite + React 19 + TS template, the natural fit:

| Layer | Tool | Why |
|-------|------|-----|
| Unit/Component | **Vitest** + **@testing-library/react** | Native Vite integration, fast |
| User interaction | @testing-library/user-event | Realistic events |
| E2E (optional) | **Playwright** | Cross-browser, SPA-friendly |
| Coverage | c8 / Vitest coverage | Built into Vitest |

Setup (when adopted):
```bash
npm i -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```
Add to `package.json`:
```json
"test": "vitest",
"test:run": "vitest run",
"test:coverage": "vitest run --coverage"
```
Add a `vitest.config.ts` (or extend `vite.config.ts`) with the `jsdom` environment and the `src` alias.

## Writing Tests (when added)

- Co-locate tests as `*.test.tsx` next to the component, or under `__tests__/`.
- Test behavior via Testing Library queries, not implementation details.
- Cover: routing (key routes render), theming (dark mode toggle), and any form validation (Formik + Yup) once forms do real work.

## TBD / Assumptions

- **TBD:** whether/when to adopt Vitest; coverage thresholds.
- **Assumption:** Vitest is the right runner given the Vite toolchain.
