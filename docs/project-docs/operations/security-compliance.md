# Security & Compliance — MatDash

## Description

Security posture and compliance considerations for MatDash. Merged view of security and compliance (no separate docs).

## Important

- MatDash is a **static, frontend-only template** with **no authentication backend, no data store, no secrets, and no PII handling** in its shipped form. The intrinsic attack surface is small.
- The main security considerations are **template-introduction risks** — what adopters must handle when they add auth/data — not vulnerabilities in the current code.
- **Auth screens are UI mocks only.** Do not treat login/register as secure; they perform no real authentication.

## Table of Contents

1. Threat Surface
2. Current Posture
3. Adopter Responsibilities (when extending)
4. Dependency Security
5. Compliance
6. Incident Response

## Scope

Security and compliance for the shipped template plus guidance for adopters. Operational monitoring in `observability-error-handling.md`.

## Goals

- State clearly what is and isn't secure out of the box.
- Give adopters a checklist for safely adding auth/data.
- Define dependency-update hygiene.

## Non Goals

- A full penetration test or compliance audit (not applicable to a template).

## Threat Surface

| Surface | Present? | Notes |
|---------|----------|-------|
| Network/API | No | No backend |
| AuthN/AuthZ | Mock only | UI only; no credentials |
| Data store | No | No DB |
| Secrets in repo | No | None shipped |
| Third-party scripts | Minimal | Vite bundle; no analytics/CDN scripts shipped |

## Current Posture

- No secrets, tokens, or credentials in the repo.
- No `dangerouslySetInnerHTML`/raw HTML rendering observed in the surveyed views (verify as the codebase grows).
- Build type-checks with strict TypeScript, reducing a class of runtime bugs.
- No CSP headers configured (host responsibility — see below).

## Adopter Responsibilities (when extending)

When adding a real backend/auth/data, address:

1. **Authentication:** implement a real auth flow; never trust the mock login.
2. **Authorization:** enforce on the server; client routing is not a security boundary.
3. **Secrets:** keep API keys/tokens server-side or in secure, httpOnly cookies; never commit them.
4. **Input handling:** validate/sanitize all user input; guard against XSS (be careful with any raw HTML rendering).
5. **Transport:** enforce HTTPS.
6. **Headers:** add a Content-Security-Policy and security headers at the host/CDN.
7. **Dependencies:** keep packages patched; run `npm audit` regularly.

## Dependency Security

- Run `npm audit` periodically and on CI; address high/critical findings.
- Watch: large dependency tree (React 19, Flowbite, ApexCharts, lodash, moment). Prefer removing unused deps (e.g., `i18next`, `eslint-config-next` if unused).
- **TBD:** automated dependabot/renovate configuration.

## Compliance

- No regulatory scope applies to the shipped template (no PII, no payments, no health data).
- If the eventual product handles regulated data (GDPR, HIPAA, PCI), compliance requirements must be added here **before** implementation.

## Incident Response

- **TBD:** severity definitions, escalation, and contacts.
- Suspected dependency vulnerability → `npm audit`, advisory check, patch + redeploy.
- Suspected compromised deploy → roll back (see `production-runbook.md`), rotate any exposed secrets.

## TBD / Assumptions

- **TBD:** security owner, IR process, compliance scope for any future product.
- **Assumption:** no regulated data in the template as shipped.
