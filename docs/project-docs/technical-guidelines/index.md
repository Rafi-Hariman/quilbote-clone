# Technical Guidelines Registry — MatDash

## Description

Registry of cross-cutting technical guideline documents for MatDash. Tier 3 ships this registry **empty** — individual guideline files are generated **on-demand only** when durable cross-cutting rules are identified and confirmed.

## Important

- **No guideline files are generated yet.** Do not create placeholder/stub guideline docs — each guideline must contain actual rules inferred from the codebase and approved by the user.
- Candidate cross-cutting patterns observed in this template (offered for user confirmation, not auto-generated):
  - **Theming via CSS variables** — brand/status colors are CSS variables mapped into Tailwind; change variables, not classes.
  - **Lazy-loaded routes** — page views use `React.lazy` + `Loadable`.
  - **Centralized Flowbite theme** — component theming lives in `custom-theme.tsx`.
- These are noted as candidates only. Generate a guideline file when the user confirms one and the rule is durable.

## Table of Contents

1. Registered Guidelines
2. How to Add a Guideline

## Scope

Index of formal cross-cutting technical rules. Domain-specific content already lives in `development/` and `operations/`.

## Goals

- Keep a single registry of guideline files.
- Avoid placeholder stubs.

## Non Goals

- Duplicating rules already owned by `development/` or `operations/` docs.

## Registered Guidelines

_None yet._

| Guideline | File | Topic |
|-----------|------|-------|
| _(none)_ | — | — |

## How to Add a Guideline

1. Confirm the pattern is durable and cross-cutting (not a one-off).
2. Create `technical-guidelines/<name>.md` with the Guideline Stable Headings (Description, Important, Table of Contents, Scope, Goals, Non Goals, plus a Rules section).
3. Fill it with **actual rules inferred from the codebase** — no placeholders.
4. Add a row to **Registered Guidelines** above.

## TBD / Assumptions

- **TBD:** whether to formalize the candidate patterns above into guideline files (pending user confirmation per the bootstrap Step 2.5 interview).
- **Assumption:** most conventions for this template are already owned by `development/ui-ux.md` and `foundation/architecture.md`, limiting the need for separate guideline files.
