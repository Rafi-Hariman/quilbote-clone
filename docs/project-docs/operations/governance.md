# Governance — MatDash

## Description

Ownership, change-control, and decision-making model for the MatDash project and its documentation.

## Important

- This is currently an **unowned vendor template** — no maintainer, release manager, or change-approval board is designated. Fill in owners before relying on governance.
- Documentation authority follows the EHA order: **project docs → codebase → agent judgment**. When code and docs conflict and authority is unclear, surface it and ask — do not guess.

## Table of Contents

1. Roles & Ownership
2. Decision Rights
3. Change Control
4. Doc Authority & Conflict Resolution
5. Records & Retention

## Scope

Who decides what, and how changes are approved. Day-to-day dev mechanics are in `workflow.md`.

## Goals

- Name clear owners (to be filled in).
- Define how doc/code conflicts are resolved.
- Keep a lightweight change-control model appropriate to a static template.

## Non Goals

- Enterprise change boards (overkill until scale demands it).

## Roles & Ownership

| Role | Responsibility | Current Owner |
|------|----------------|---------------|
| Product Owner | Vision, scope, priorities | **TBD** |
| Maintainer | Code quality, merges | **TBD** |
| Doc Owner | Keeps `docs/project-docs/` accurate | **TBD** |
| Release Manager | Versioning, deploys | **TBD** |
| Security Owner | Security posture | **TBD** (see `security-compliance.md`) |

## Decision Rights

| Decision Type | Decided By |
|----------------|-----------|
| Requirements/scope (PRD) | Product Owner |
| Architecture/stack | Maintainer + Product Owner |
| Docs content | Doc Owner |
| Releases/deploys | Release Manager |
| Security issues | Security Owner |

For material architecture, naming, or tool changes, ask before acting (per agent rule 1.1).

## Change Control

- All changes via PR into `main` (once git is initialized — see `workflow.md`).
- Feature work follows SDD: docs → tests → code → traceability.
- Breaking changes require PRD/architecture update and a note in the PR description.

## Doc Authority & Conflict Resolution

Authority order (highest first):
1. Project docs under `docs/project-docs/`.
2. Codebase.
3. Agent judgment.

When two docs conflict, the **owning doc** wins (e.g., PRD owns requirements, architecture owns stack). When code and docs conflict and authority is unclear, surface the conflict with evidence and ask the owner — do not silently pick one.

## Records & Retention

- Decisions recorded in PR descriptions and the relevant owning doc.
- **TBD:** whether a formal ADR (architecture decision record) log is warranted.

## TBD / Assumptions

- **TBD:** all role owners.
- **Assumption:** lightweight, PR-based governance until team size/scale demands more.
