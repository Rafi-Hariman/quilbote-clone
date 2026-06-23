# Workflow — MatDash

## Description

The developer loop: branching, coding standards, verification gates, and the pull-request process for the MatDash codebase.

## Important

- This repo is **not currently a git repository** (no `.git`). The version-control steps below assume git is initialized; until then there are no branches/PRs to follow. See "Bootstrap note" below.
- The **SDD rule applies**: update project docs first, then write tests, then write code, then map the change back to a spec requirement. Do not write code for features absent from `foundation/prd.md`.
- The lint gate is strict: `npm run lint` fails on any warning (`--max-warnings 0`).

## Table of Contents

1. Dev Loop
2. Branching Strategy
3. Coding Standards
4. Verification Gates
5. Pull Request Process
6. SDD Workflow Reminder
7. Bootstrap Note (Not a Git Repo)

## Scope

How work flows from idea to merged change. Architecture is in `architecture.md`; exact commands in `getting-started.md` and `testing.md`.

## Goals

- Define a repeatable, low-friction dev loop.
- Pin the quality gates that must pass before merge.
- Anchor the SDD-first rule so specs lead implementation.

## Non Goals

- CI pipeline internals (see `operations/ci-cd.md`).
- Release management (no release process exists yet).

## Dev Loop

1. Pick a spec/requirement from `foundation/prd.md` (create/update the spec first if none exists).
2. Branch from `main` (see Branching).
3. Implement, following Coding Standards.
4. Run gates: `npm run lint`, `npm run build`.
5. Open a PR; link the requirement; ensure gates green.
6. Merge after review.

## Branching Strategy

> Applies once `git init` has been run.

- `main` — always deployable; protected.
- `feature/<short-desc>` — new capability.
- `fix/<short-desc>` — bug fix.
- `chore/<short-desc>` — tooling/docs.

Keep branches short-lived; rebase onto `main` before merge.

## Coding Standards

- **TypeScript strict** (`tsconfig.json`): `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`.
- **ESLint** (`.eslintrc.cjs`): `eslint:recommended`, `@typescript-eslint/recommended`, `react-hooks/recommended`, plus `react-refresh/only-export-components`.
- **Formatting:** `.prettierrc` (run your editor's Prettier).
- Match existing style: function components, `src/*` path alias, CSS-variable tokens for color.
- Preserve unrelated comments and structure (per agent rule 5.4).

## Verification Gates

Before merge, all of:

| Gate | Command | Notes |
|------|---------|-------|
| Lint | `npm run lint` | Zero warnings |
| Type-check + Build | `npm run build` | `tsc` then `vite build` |
| Manual smoke | `npm run dev` → exercise changed routes | No automated tests exist yet |

## Pull Request Process

1. PR title describes the change; body links the PRD requirement (e.g., `FR-x`).
2. Screenshots/recordings for UI changes.
3. Confirm lint + build pass.
4. One approving review required (TBD: reviewer(s)).
5. Squash-merge into `main`.

## SDD Workflow Reminder

For any feature work:
1. **Docs first** — update `foundation/prd.md` (and `api-contract.md`/`ui-ux.md` as relevant).
2. **Tests** — generate tests from the spec (note: no test runner is configured yet — see `testing.md`).
3. **Code** — implement to pass the tests.
4. **Map back** — log the requirement the change satisfies.

Refuse to write code for features not in the spec.

## Bootstrap Note (Not a Git Repo)

`git rev-parse --is-inside-work-tree` returns false for this checkout. To enable the branching/PR workflow above:

```bash
git init
git add -A
git commit -m "chore: initial commit"
git branch -M main
```

Then add a remote and proceed. **TBD:** preferred remote / hosting (GitHub Pages deployment already implies GitHub).

## TBD / Assumptions

- **TBD:** reviewers, branch-protection rules, remote hosting.
- **Assumption:** standard trunk-based (`main` + short feature branches) once git is initialized.
