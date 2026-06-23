# UI/UX — MatDash

## Description

Design system, theming, and component conventions for MatDash. *Inferred from codebase.*

## Important

- Styling is **Tailwind CSS + Flowbite React**, with all colors driven by **CSS variables** mapped into the Tailwind theme (`tailwind.config.ts` ↔ `src/css/theme/default-colors.css`).
- Dark mode is class-based (`darkMode: 'class'`); toggle the `.dark` class.
- Flowbite is themed centrally via `src/utils/theme/custom-theme.tsx` and applied through the `<Flowbite theme={...}>` provider in `App.tsx`.
- Layout follows two shells: **FullLayout** (app) and **BlankLayout** (auth/error).

## Table of Contents

1. Design Tokens
2. Theming & Dark Mode
3. Typography & Fonts
4. Components
5. Layouts & Navigation
6. Icons
7. Conventions

## Scope

Visual system and component patterns. Stack/structure in `architecture.md`; requirements in `prd.md`.

## Goals

- Document the token system so theme changes are predictable.
- Codify component/layout conventions for consistency.

## Non Goals

- A full component catalog (browse `src/components/`).

## Design Tokens

Colors are semantic CSS variables consumed by Tailwind:

| Token | Variable | Use |
|-------|----------|-----|
| `primary` | `--color-primary` | Brand/primary actions |
| `secondary` | `--color-secondary` | Secondary actions |
| `success/info/warning/error` | `--color-*` | Status colors |
| `light*` (lightprimary, …) | `--color-light*` | Tinted backgrounds |
| `border`, `bordergray`, `muted`, `bodytext`, `surface` | various | Neutrals |
| Dark variants | `--color-dark*`, `darkmuted`, etc. | Dark-mode counterparts |

Shadow tokens (`shadow-md`, `elevation1`…`elevation4`, `btnshdw`, …) and border-radius tokens (`sm`, `md`, `lg`, `tw`, `bb`) are also defined in `tailwind.config.ts`.

**Change a brand color → edit the CSS variable in `src/css/theme/default-colors.css`, not Tailwind classes.**

## Theming & Dark Mode

- `tailwind.config.ts`: `darkMode: 'class'`.
- Flowbite's `ThemeModeScript` runs at load to avoid a flash; `<Flowbite theme={{ theme: customTheme }}>` applies the central Flowbite theme.
- Light/dark token sets coexist via the CSS variables (dark variants swap under `.dark`).

## Typography & Fonts

- Font family: `Manrope` (with `system-ui`, `serif` fallbacks) — set in `tailwind.config.ts` `fontFamily.sans`.
- Custom font-size scale (`13`, `15`, `17`, `22`, …) and letter-spacing scale (`tightest`…`widest`).

## Components

Organized under `src/components/`:
- `shared/` — generic building blocks
- `dashboard/` — dashboard widgets/cards
- `tables/`, `forms/`, `shadows/`, `typography/` — domain primitives matching their views

Charts via `react-apexcharts`; forms via Formik + Yup.

## Layouts & Navigation

- `layouts/full/` — sidebar (`sidebar/NavItems`), header (`header/`), shared logo, breadcrumb, and the `Loadable` lazy wrapper.
- `layouts/blank/` — minimal shell for auth/error pages.
- Sidebar items are data-driven (`Sidebaritems`, `ChildItem`) with active-route highlighting.

## Icons

- `@iconify/react` (dynamic, by icon name) — used in the sidebar nav.
- `@tabler/icons-react` — static icon set.

## Conventions

- Prefer Tailwind utility classes; use the semantic color tokens (not raw hex).
- For new color/brand values, extend via CSS variables, then (if needed) map in Tailwind.
- Keep Flowbite component theming centralized in `custom-theme.tsx`.
- Lazy-load new page views and wrap them in `Loadable`.

## TBD / Assumptions

- **TBD:** formal design spec / Figma source; accessibility (a11y) targets.
- **Inferred from codebase:** all token and structure facts above.
