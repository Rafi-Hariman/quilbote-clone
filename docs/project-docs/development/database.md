# Database — MatDash

## Description

Data persistence layer for MatDash.

## Important

- **Not applicable — frontend-only.** MatDash has **no database, no ORM, no persistence layer.** All data shown in views is static/mock.
- This file is a placeholder per the Tier 3 mandatory doc set. It activates only when persistence is introduced, and that must be specified in `foundation/prd.md` first (SDD rule).

## Table of Contents

1. Status
2. When This Doc Becomes Active
3. Schema Template (for future use)

## Scope

Stored data model, migrations, and access patterns. None exist today.

## Goals

- Make the absence of persistence explicit.
- Provide a structure for the day a database is added.

## Non Goals

- Inventing a schema.

## Status

**No database.** Architecture confirms no data layer (`foundation/architecture.md`).

## When This Doc Becomes Active

Fill this doc when any of:
- A relational/NoSQL database is added.
- Server-side persistence is introduced.
- The app stores user data beyond ephemeral client state.

Capture the requirement in `foundation/prd.md` first.

## Schema Template (for future use)

When active, document:

- Engine + version (e.g., PostgreSQL 16).
- Connection config / env vars (never commit credentials).
- Entity/table definitions, relationships, indexes.
- Migration tooling and workflow (e.g., Prisma Migrate / Flyway).
- Access patterns and the data-access layer convention.
- Backup/restore (cross-link `operations/production-runbook.md`).

## TBD / Assumptions

- **TBD:** everything — no database exists.
- **Assumption:** none warranted until persistence is chosen.
