# Production Runbook — MatDash

## Description

Operational procedures for deploying and running the MatDash static site in production, and for responding to common issues.

## Important

- MatDash is a **static SPA** — "production" is a static host (GitHub Pages / Netlify / any static CDN). There is no server process to restart, no logs to tail server-side.
- The only runtime concern is correct **base path** and **SPA routing fallback**.
- There is **no monitoring/alerting** wired up today (see `observability-error-handling.md`).

## Table of Contents

1. Service Overview
2. Deploy Procedure
3. Post-Deploy Verification
4. Rollback
5. Common Incidents & Runbooks
6. On-Call / Contacts

## Scope

What an operator does to ship and support the site. Build/CI detail in `ci-cd.md`.

## Goals

- Give step-by-step deploy and rollback procedures.
- Provide quick fixes for the most likely incidents (blank page, 404 on refresh, broken assets).

## Non Goals

- Backend/database ops (none exist).

## Service Overview

| Item | Value |
|------|-------|
| Type | Static SPA |
| Build output | `dist/` |
| Base path | `/MatDash` |
| Runtime deps | None (browser only) |
| Hosts | GitHub Pages, Netlify |

## Deploy Procedure

### GitHub Pages (manual)
```bash
npm ci
npm run deploy     # builds (predeploy) then publishes dist/ via gh-pages
```

### Netlify
- Connect repo; build command `npm run build`; publish directory `dist`.
- Push to the configured branch to trigger a deploy.

### Generic static host
```bash
npm run build
# upload contents of dist/ to the host root (or under /MatDash if using that base path)
```

## Post-Deploy Verification

1. Open the site URL → dashboard loads.
2. Navigate every top-level route (dashboard, typography, table, form, shadow, icons, sample, login, register).
3. Refresh on a deep route → page loads (not 404) — confirms SPA fallback.
4. Toggle dark mode → theme switches.
5. Check browser console for errors.

## Rollback

- **GitHub Pages:** redeploy a previous commit — `git checkout <prev-commit> -- . && npm run deploy` (once git is initialized), or use the Pages deployment history if available.
- **Netlify:** use the Netlify dashboard "Rollback to previous deploy".
- **Generic:** re-upload the previous `dist/`.

## Common Incidents & Runbooks

### INC-1: Blank page / white screen
- **Cause:** JS bundle fails to load — usually wrong base path or build not run.
- **Fix:** confirm `dist/` uploaded; confirm host serves at the path matching `vite.config.ts` `base` (`/MatDash`) and router `basename`.

### INC-2: 404 on refresh/deep-link
- **Cause:** host has no SPA fallback to `index.html`.
- **Fix:** add fallback rule. Netlify: already in `netlify.toml`. Others: configure "rewrite all → index.html".

### INC-3: Assets 404 after path change
- **Cause:** base path mismatch.
- **Fix:** set `base` in `vite.config.ts` and `basename` in `src/routes/Router.tsx` to the new path, rebuild, redeploy.

### INC-4: Build fails in CI but not locally
- **Cause:** type error caught by `tsc` or lint warning (`--max-warnings 0`).
- **Fix:** run `npm run build` and `npm run lint` locally; fix before redeploy.

## On-Call / Contacts

- **TBD:** owner / on-call rotation.
- **TBD:** hosting account admins (GitHub repo owner, Netlify owner).

## TBD / Assumptions

- **TBD:** real production URL, owner, SLA.
- **Assumption:** static hosting only; no server-side incidents possible.
