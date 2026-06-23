# PRD — MatDash

## Description

Product Requirements Document for the MatDash dashboard template. Defines vision, personas, functional scope, and requirements. Because MatDash is a **vendor UI template**, the "product" here is the template/starter-kit itself unless an adopter redefines it for a concrete business product.

## Important

- This PRD describes the **template as delivered**. When MatDash is adopted as a real product, replace the vision/personas/requirements here with product-specific truth (and follow the SDD workflow: update this doc first, then tests, then code).
- The template ships **demo/mock data and static views** — there is no real domain logic, persistence, or authentication backend.
- `i18next` is a declared dependency but **not yet wired** into `src/` — internationalization is a capability gap, not a delivered feature.

## Table of Contents

1. Vision
2. Personas
3. Functional Requirements
4. Non-Functional Requirements
5. Out of the Box (Template Features)
6. Requirements Traceability Summary

## Scope

What MatDash is for, who it serves, and what it must do as a template foundation. Stack and structure live in `architecture.md`; verification in `testing.md`.

## Goals

- Establish a clear vision and scope for the template.
- Enumerate the functional capabilities shipped out of the box.
- Make explicit what is **not** included (auth backend, persistence, real data) so adopters know what to build.

## Non Goals

- Define a concrete business product or domain (TBD until adopted).
- Prescribe a specific backend or API (none exists).
- Cover deployment infrastructure design (see `operations/`).

## Vision

Provide a polished, themeable React admin-dashboard starter that lets teams skip the boilerplate of layouts, routing, charts, tables, forms, and dark/light theming, and go straight to building product features.

## Personas

- **Frontend Developer (primary):** adopts the template, extends views/routes, wires it to a real API, and customizes the theme.
- **Designer:** adjusts the design tokens (CSS variables) and component styling.
- **Project Lead / Decision Maker:** evaluates the template as a dashboard foundation.

> **TBD:** Concrete end-users of the eventual product built on this template.

## Functional Requirements

| ID | Requirement | Status |
|----|-------------|--------|
| FR-1 | Full application shell with header, sidebar, and content area | Delivered (`layouts/full`) |
| FR-2 | Blank layout for auth/error screens | Delivered (`layouts/blank`) |
| FR-3 | Client-side routing with lazy-loaded views | Delivered (`routes/Router.tsx`, `Loadable`) |
| FR-4 | Dashboard view with charts | Delivered (`views/dashboards`, ApexCharts) |
| FR-5 | Reusable UI views: tables, forms, typography, shadows, icons | Delivered (`views/*`) |
| FR-6 | Auth screens (login, register, 404) | Delivered (UI only, no backend) |
| FR-7 | Light/dark theming via CSS variables + Tailwind | Delivered (`darkMode: class`, theme CSS) |
| FR-8 | Form handling & validation | Capability ready (Formik + Yup); sample form delivered |
| FR-9 | Internationalization | **Not delivered** (i18next dependency present but unused) |
| FR-10 | Real authentication / authorization | **Not delivered** (UI mock only) |
| FR-11 | Data persistence / backend | **Not delivered** |

## Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | Type-safe codebase (`strict: true`, `noUnusedLocals/Parameters`) |
| NFR-2 | Zero-warning lint gate (`--max-warnings 0`) |
| NFR-3 | Production build type-checks before emit (`tsc && vite build`) |
| NFR-4 | SPA client-side routing with host fallback |
| NFR-5 | Static, hostable output (no server runtime) |

## Out of the Box (Template Features)

- **Layouts:** `FullLayout` (app shell) and `BlankLayout` (auth/error).
- **Views:** dashboard, typography, table, form, shadow, icons (Solar), sample page, login, register, error/404.
- **Components:** shared UI, dashboard widgets, tables, forms, shadows, typography primitives.
- **Theming:** Flowbite React with a custom theme (`utils/theme/custom-theme.tsx`), Tailwind tokens bound to CSS variables, dark mode via `.dark` class.
- **Charts:** ApexCharts (`react-apexcharts`).
- **Icons:** `@iconify/react`, `@tabler/icons-react`.

## Requirements Traceability Summary

Per SDD, every code feature maps to a requirement. Current template features map to FR-1…FR-8 above. Gaps (FR-9 internationalization, FR-10 auth, FR-11 persistence) must be specified here **before** implementation work begins.

## TBD / Assumptions

- **TBD:** product vision, real personas, business KPIs — pending adoption.
- **Assumption:** the template will be customized rather than used unmodified in production.
