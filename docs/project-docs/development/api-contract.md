# API Contract — MatDash

## Description

External interface contracts for MatDash.

## Important

- **Not applicable — frontend-only.** MatDash ships **no API** (no backend, no server, no data endpoints). There is no API contract to document yet.
- This file exists as a placeholder per the Tier 3 mandatory doc set. It will be filled in **when a backend/API is introduced**, and that work must be specified in `foundation/prd.md` first (SDD rule).

## Table of Contents

1. Status
2. When This Doc Becomes Active
3. Contract Template (for future use)

## Scope

The API surface the app consumes or exposes. None exists today.

## Goals

- Make the absence of an API explicit so no one assumes one exists.
- Provide a ready structure for the day an API is added.

## Non Goals

- Inventing endpoints or data shapes.

## Status

**No API.** Views use static/mock content. Architecture confirms no network/data layer (`foundation/architecture.md`).

## When This Doc Becomes Active

Fill this doc when any of:
- A backend service is added.
- The frontend calls remote endpoints.
- Auth moves from mock UI to a real auth service.

That work must first be captured as a requirement in `foundation/prd.md`.

## Contract Template (for future use)

When active, document each endpoint:

| Method | Path | Request | Response (success) | Errors | Auth |
|--------|------|---------|--------------------|--------|------|
| _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ |

Plus: base URL/env, error envelope shape, pagination convention, versioning, rate limits, and idempotency rules. Pair this with a network-error handling convention in `operations/observability-error-handling.md`.

## TBD / Assumptions

- **TBD:** everything — no API exists.
- **Assumption:** REST/JSON unless a different style is chosen when the API is added.
