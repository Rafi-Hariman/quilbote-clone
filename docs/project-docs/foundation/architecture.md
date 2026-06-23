# Architecture — MatDash

## Description

Stack, structure, and runtime architecture of the MatDash frontend. *Inferred from codebase* until confirmed by the user.

## Important

- **Frontend-only SPA.** No server, no database, no API layer shipped. Architecture is entirely client-side rendering + static hosting.
- Routing uses `react-router` v7 (`createBrowserRouter`) with a fixed `basename: '/MatDash'`; Vite `base` is also `/MatDash`.
- Views are **code-split** via `React.lazy` + a `Loadable` wrapper (suspense fallback spinner).
- Styling = **Tailwind CSS + Flowbite React**, with design tokens defined as CSS variables and mapped into the Tailwind theme.

## Table of Contents

1. High-Level Architecture
2. Technology Stack
3. Directory Structure
4. Request / Render Flow
5. Theming & Dark Mode
6. Routing
7. State & Data
8. Build & Deployment
9. Architectural Decisions

## Scope

How the application is structured and how its parts interact at runtime. Requirements live in `prd.md`; the dev loop in `workflow.md`; UI conventions in `development/ui-ux.md`.

## Goals

- Document the real (Vite) architecture accurately.
- Explain the layering: entry → providers → router → layouts → views.
- Surface the gaps (no backend, i18n not wired) as architectural facts.

## Non Goals

- API or database design (none exists — see `api-contract.md`, `database.md`).
- Component-level styling reference (see `development/ui-ux.md`).

## High-Level Architecture

```
index.html
  └─ src/main.tsx                 (createRoot, Suspense fallback = Spinner, globals.css)
       └─ src/App.tsx             (Flowbite provider + ThemeModeScript + RouterProvider)
            └─ src/routes/Router.tsx   (createBrowserRouter, basename /MatDash, lazy views)
                 ├─ FullLayout  → dashboard / typography / table / form / shadow / icons / sample
                 └─ BlankLayout → login / register / 404
```

Single page application. Everything renders in the browser; `dist/` is static output.

## Technology Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Language | TypeScript 5.5 (`strict`) | `tsconfig.json` |
| UI Framework | React 19 | |
| Build Tool | Vite 5 | `@vitejs/plugin-react`, `@svgr/rollup` |
| Routing | react-router 7 | `createBrowserRouter` |
| Styling | Tailwind CSS 3.4 + Flowbite React | `darkMode: 'class'` |
| Charts | ApexCharts / react-apexcharts | |
| Icons | @iconify/react, @tabler/icons-react | |
| Forms | Formik + Yup | |
| Animation | AOS | |
| Scrollbar | simplebar-react | |
| i18n | i18next | **declared but not yet used in `src/`** |
| Deploy | gh-pages, Netlify | static hosting |

## Directory Structure

```
src/
├─ App.tsx              # Providers + router
├─ main.tsx             # Entry, Suspense
├─ routes/Router.tsx    # Browser router config (lazy)
├─ layouts/
│  ├─ full/             # App shell: header, sidebar, shared (logo, breadcrumb, loadable)
│  └─ blank/            # Auth/error shell
├─ views/               # Page-level screens (dashboard, tables, forms, auth, ...)
├─ components/          # Reusable UI (tables, forms, shared, dashboard, typography, shadows)
├─ types/               # TS interfaces (auth, layout/sidebar)
├─ utils/theme/         # Flowbite custom theme
├─ css/                 # globals, theme (default-colors.css), layouts, override
└─ assets/              # images, svgs
```

## Request / Render Flow

1. `index.html` loads `src/main.tsx`.
2. `createRoot` renders `<App/>` inside `<Suspense fallback={<Spinner/>}>`.
3. `App` mounts `Flowbite` (custom theme) + `ThemeModeScript` + `RouterProvider`.
4. `react-router` matches the URL to a layout + view; lazy chunks load on navigation.

There is no network/data-fetching layer shipped — views use static/mock content.

## Theming & Dark Mode

- `tailwind.config.ts` maps semantic colors (`primary`, `secondary`, `success`, …) to **CSS variables** (`--color-primary`, …) defined in `src/css/theme/default-colors.css`.
- Dark mode via Tailwind `darkMode: 'class'` (toggle the `.dark` class).
- Flowbite React themed centrally via `src/utils/theme/custom-theme.tsx`.

## Routing

- Defined in `src/routes/Router.tsx` as an array consumed by `createBrowserRouter({ basename: '/MatDash' })`.
- Two top-level route groups: `FullLayout` (app routes) and `BlankLayout` (auth/error).
- Unknown routes redirect to `/auth/404`.
- All view imports are lazy + wrapped in `Loadable`.

## State & Data

- No global state library shipped. Local component state only.
- No data-fetching/cache layer (no React Query/Redux). **TBD** when wiring a real API.

## Build & Deployment

- Build: `tsc` (type-check) → `vite build` → `dist/`.
- Hosts: GitHub Pages (`gh-pages`) and Netlify (SPA fallback redirect in `netlify.toml`).
- Base path `/MatDash` must match between `vite.config.ts` and router `basename`.

## Architectural Decisions

| Decision | Rationale (Inferred) |
|----------|----------------------|
| Vite over CRA | Faster HMR/modern tooling (shipped README is stale CRA text) |
| Code-splitting via lazy + Loadable | Reduce initial bundle; per-view chunks |
| CSS variables for color tokens | Runtime-themeable, supports dark mode without rebuild |
| Flowbite + Tailwind | Utility-first with accessible component primitives |
| Fixed `/MatDash` base | Matches the GitHub Pages project-page URL convention |

## TBD / Assumptions

- **TBD:** real API/data layer and state management approach.
- **Inferred from codebase:** all structural facts above.
