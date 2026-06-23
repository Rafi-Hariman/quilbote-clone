# CI/CD — MatDash

## Description

Build, quality-gate, and deployment pipelines for MatDash. *Inferred from codebase* — there is currently **no CI workflow file** (`.github/workflows/`, etc.) in the repo; this doc describes the configured commands and the existing static-hosting deploy targets, plus a recommended minimal CI.

## Important

- **No CI pipeline exists today.** Deploy today is manual (`npm run deploy` to GitHub Pages) or push-based (Netlify via `netlify.toml`).
- The build is `tsc && vite build` — a failed type-check blocks the build.
- Deploy target base path is `/MatDash`.

## Table of Contents

1. Pipeline Overview
2. Build Stage
3. Quality Gates
4. Deploy Targets
5. Recommended Minimal CI
6. Secrets & Env

## Scope

How the project builds and ships. Local commands live in `getting-started.md`; ops procedures in `production-runbook.md`.

## Goals

- Document the as-is build/deploy mechanism.
- Provide a ready-to-add minimal CI workflow.

## Non Goals

- Hosting-account provisioning.
- Backend deployment (none exists).

## Pipeline Overview

```
(lint) ──> (type-check + build: tsc & vite build) ──> dist/ ──> deploy (gh-pages | Netlify)
```

No automated orchestration currently; stages are run manually or by the host.

## Build Stage

- Command: `npm run build`
- Steps: `tsc` (type-check, `noEmit`-style gate) then `vite build` → `dist/`.
- Output: static assets under `dist/`, base path `/MatDash`.

## Quality Gates

| Gate | Command | Blocking? |
|------|---------|-----------|
| Lint | `npm run lint` (`--max-warnings 0`) | Should be |
| Type-check + Build | `npm run build` | Yes |
| Tests | n/a | No runner configured |

## Deploy Targets

- **GitHub Pages:** `npm run deploy` → `predeploy` builds, then `gh-pages -d dist`. `homepage: https://themewagon.github.io/MatDash/`.
- **Netlify:** `netlify.toml` SPA fallback (`/* → /`, 200). Build command on Netlify would be `npm run build`, publish dir `dist`.

## Recommended Minimal CI

When a pipeline is added (e.g., `.github/workflows/ci.yml`):

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

> Optional: add a `deploy` job using `peaceiris/actions-gh-pages` on pushes to `main` if automating GitHub Pages.

## Secrets & Env

- None currently required (static site, no env injection).
- If deploy automation is added, store hosting tokens (e.g., `GH_TOKEN`, Netlify credentials) in CI secrets — **never** commit them.

## TBD / Assumptions

- **TBD:** chosen CI provider and node version pin.
- **Assumption:** GitHub Actions for CI; GitHub Pages and/or Netlify for deploy.
