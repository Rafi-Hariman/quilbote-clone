# Getting Started — MatDash

## Description

How to install, run, build, and deploy the MatDash React + Vite + TypeScript dashboard template locally.

## Important

- **Toolchain is Vite, not Create React App.** Ignore the `npm start` / `npm test` / `npm run eject` instructions in the shipped `README.md` — they are stale CRA boilerplate. Use the commands below.
- Requires **Node.js** (compatible with Vite 5 / TypeScript 5.5; recommend Node 18+).
- The dev server serves at the base path `/MatDash`; the production router also uses basename `/MatDash`. Adjust `vite.config.ts` (`base`) and `src/routes/Router.tsx` (`basename`) if deploying at a different path.
- `npm install` was already run — `node_modules/` is present.

## Table of Contents

1. Prerequisites
2. Installation
3. Development
4. Build & Preview
5. Lint
6. Deployment
7. Common Commands
8. Troubleshooting

## Scope

Local setup and the day-to-day developer command loop. Verification detail lives in `development/testing.md`; deploy detail in `operations/ci-cd.md` and `operations/production-runbook.md`.

## Goals

- Get a new contributor running the dev server in minutes.
- Provide the canonical command set (replacing stale README instructions).
- Explain the `/MatDash` base-path convention and where to change it.

## Non Goals

- Documenting every view/component (see `foundation/architecture.md` and `development/ui-ux.md`).
- CI pipeline configuration (see `operations/ci-cd.md`).

## Prerequisites

- **Node.js** 18+ (LTS recommended).
- **npm** (ships with Node). A `package-lock.json` is present, so prefer `npm ci` for reproducible installs.
- A modern browser.

## Installation

```bash
# from repo root
npm ci        # reproducible install from package-lock.json
# or
npm install
```

## Development

```bash
npm run dev
```

Starts the Vite dev server with Hot Module Replacement (HMR). Open the printed local URL (served under `/MatDash`).

## Build & Preview

```bash
npm run build     # type-checks (tsc) then builds to dist/
npm run preview   # serves the production build locally
```

## Lint

```bash
npm run lint
```

Runs ESLint over `ts`/`tsx` with `--max-warnings 0` (see `.eslintrc.cjs`). Note: `eslint-config-next` is listed as a dev dependency but the active config extends `eslint:recommended`, `@typescript-eslint/recommended`, and `react-hooks/recommended`.

## Deployment

Static hosting only — the build output in `dist/` is a static SPA.

- **GitHub Pages:** `npm run deploy` runs `predeploy` (build) then `gh-pages -d dist`. Homepage configured as `https://themewagon.github.io/MatDash/`.
- **Netlify:** `netlify.toml` defines a SPA fallback redirect (`/* -> /`, 200) for client-side routing.

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm ci` | Reproducible install |
| `npm run dev` | Start Vite dev server (HMR) |
| `npm run build` | `tsc` type-check + Vite production build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm run deploy` | Build + publish to GitHub Pages |

## Troubleshooting

- **Blank page / 404 on refresh:** SPA routing fallback not configured for your host. For Netlify the redirect in `netlify.toml` handles it; for other hosts add an equivalent fallback-to-`index.html` rule.
- **Assets 404 when served at root:** `base: '/MatDash'` in `vite.config.ts` prefixes all assets. Change `base` to `'/'` (or your path) and update the router `basename` in `src/routes/Router.tsx` to match.
- **Type errors blocking build:** `npm run build` runs `tsc` first with `strict: true` (see `tsconfig.json`). Fix type errors before the build will emit.

## TBD / Assumptions

- **TBD:** exact Node version pin / `.nvmrc`. Recommend adding one.
- **Assumption:** Node 18+ is sufficient for Vite 5. Confirm on your environment.
