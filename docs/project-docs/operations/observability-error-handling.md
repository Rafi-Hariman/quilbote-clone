# Observability & Error Handling — MatDash

## Description

Runtime visibility (logs, metrics, traces, errors) and error-handling conventions for MatDash. Merged view.

## Important

- **No observability tooling is wired up.** There is no error-reporting service, analytics, APM, or structured logging in the shipped template.
- The only runtime error boundary today is React's `<Suspense fallback={<Spinner/>}>` for lazy-load fallback — there is **no React Error Boundary** catching render errors.
- Because it's a static SPA, "logs" are **browser console logs** only; there is no server log stream.

## Table of Contents

1. Current Visibility
2. Error Handling Conventions
3. Gaps & Recommendations
4. Incident Detection

## Scope

What you can see at runtime and how errors are handled client-side. Security/ops procedures in `security-compliance.md` and `production-runbook.md`.

## Goals

- Be honest about the (minimal) current observability.
- Define a baseline error-handling convention to adopt.
- Recommend the smallest useful monitoring setup.

## Non Goals

- Server-side observability (no server exists).

## Current Visibility

| Signal | Status |
|--------|--------|
| Browser console errors/warnings | Visible to the developer only |
| Build-time errors | Caught by `tsc` / Vite |
| Lazy-load failures | Suspense fallback (`Spinner`); no retry/error UI |
| Render errors | **Unhandled** (no Error Boundary) |
| Client-side analytics | **None** |
| Error reporting (Sentry, etc.) | **None** |
| Performance metrics | **None** |

## Error Handling Conventions

- **Lazy views:** wrapped in `Loadable`; chunk-load failure currently surfaces as Suspense fallback, not a user-facing error.
- **Type safety:** strict TS catches many errors at build time.
- **Network:** no fetch layer exists yet, so no network-error convention is established. (TBD when an API is added.)

Recommended baseline to adopt:
- Add a top-level **React Error Boundary** around the routed content with a user-friendly fallback.
- Add chunk-load retry/recovery for lazy routes.
- Standardize a network-error pattern when the API layer is introduced.

## Gaps & Recommendations

1. **Error Boundary** — add one at the app shell.
2. **Error reporting** — integrate a service (e.g., Sentry) for production; gate behind env.
3. **Analytics** — optional; add only if product needs usage insight.
4. **Network error contract** — define alongside any API (see `api-contract.md`).

## Incident Detection

- Today: detection is manual (user reports, developer console).
- After adding error reporting: failures surface in the tool's dashboard; route per `production-runbook.md`.

## TBD / Assumptions

- **TBD:** chosen error-reporting/analytics tools, env gating.
- **Assumption:** no production monitoring needed until real users exist.
