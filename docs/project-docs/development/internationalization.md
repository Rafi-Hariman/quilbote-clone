# Internationalization — MatDash

## Description

Internationalization (i18n) posture and conventions for MatDash.

## Important

- **`i18next` is declared as a dependency but is NOT wired into the codebase.** A search of `src/` found no `useTranslation`, `i18next.t`, or `initReactI18next` usage. i18n is a **capability gap, not a delivered feature**.
- RTL support is hinted at by a dependency (`stylis-plugin-rtl`) but no RTL wiring is confirmed in `src/`.
- All user-facing strings are currently **hardcoded** in components.

## Table of Contents

1. Status
2. Dependencies Present
3. When i18n Becomes Active
4. Conventions to Adopt

## Scope

Multi-language and RTL support. String/translation workflow. Requirements in `prd.md` (FR-9, currently not delivered).

## Goals

- Be explicit that i18n is not implemented.
- Provide the convention for when it is.

## Non Goals

- Inventing a translation catalog.

## Status

**Not implemented.** Strings are hardcoded; no locale switching exists.

## Dependencies Present

| Dependency | Purpose | Used in `src/`? |
|------------|---------|-----------------|
| `i18next` | Core i18n framework | **No** |
| `stylis-plugin-rtl` | RTL styling support (Emotion/stylis) | Not confirmed |

> Consider removing `i18next` if no near-term plan to internationalize, to avoid an unused dependency.

## When i18n Becomes Active

Capture the requirement in `foundation/prd.md` (FR-9) first, then:
1. Add `react-i18next` and initialize `i18next` with `initReactI18next`.
2. Extract hardcoded strings into locale catalogs (e.g., `src/locales/<lang>/common.json`).
3. Provide a locale switcher; default to a base locale.
4. Wire date/number formatting (e.g., via `date-fns` locales — `date-fns` is already a dependency).

## Conventions to Adopt

- Use the `t("key")` / `useTranslation` hook everywhere a user-facing string appears.
- Namespace catalogs by feature to keep them manageable.
- Gate RTL behind locale (set `dir="rtl"` on `<html>` for RTL locales).
- Add `lang`/`dir` attributes for accessibility.

## TBD / Assumptions

- **TBD:** target locales, RTL requirements, whether to keep `i18next`.
- **Assumption:** if i18n is needed, `react-i18next` is the natural choice (already half-present).
