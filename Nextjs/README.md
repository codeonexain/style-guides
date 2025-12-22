# Next.js Style Guide

*A practical, opinionated approach to building Next.js applications*

## Table of Contents

1. [General Principles](#general-principles)
1. [Project Structure](#project-structure)
1. [Boilerplate Skeleton](#boilerplate-skeleton)
1. [TypeScript & Tooling](#typescript--tooling)
1. [Code Style](#code-style)
1. [Routing & Layout](#routing--layout)
1. [Data Fetching](#data-fetching)
1. [State Management](#state-management)
1. [API Routes](#api-routes)
1. [Error Handling](#error-handling)
1. [Testing](#testing)
1. [Performance](#performance)
1. [Environment & Configuration](#environment--configuration)
1. [Documentation](#documentation)

---

## General Principles

- Prefer clear, explicit code over clever abstractions.
- Treat the app as a collection of cohesive features, not pages glued together.
- Keep server concerns (data fetching, mutations) separate from presentational UI.
- Embrace conventions of Next.js (app router, file-based routing, server components) where it simplifies code.
- Optimize for long-term maintainability: consistent patterns matter more than specific library choices.

---

## Project Structure

- Use a `src/` root with clear separation between routing, features, shared UI, and utilities.
- Recommended high-level layout (for Next.js 13+ app router):
  - `src/`
    - `app/` – routes, layouts, and route groups.
    - `features/` – feature-specific logic and components.
    - `components/` – shared, reusable UI components.
    - `lib/` – utilities (fetchers, formatters, config helpers).
    - `styles/` – global styles, theme tokens.
  - `public/` – static assets.
  - `tests/` – unit and integration tests.
  - `e2e/` – end-to-end tests (Playwright/Cypress, etc.).
  - `next.config.mjs`, `tsconfig.json`, `package.json` – configuration and metadata.
- Inside each feature folder (`src/features/<feature>`), group by responsibility:
  - `components/` – feature-specific UI.
  - `lib/` – feature-specific helpers, data access.
  - `types.ts` – TypeScript types/interfaces.

---

## Boilerplate Skeleton

A minimal Next.js app-router skeleton is provided in `nextjs/boilerplate`. Use it as a starting point for new apps and adjust as needed.

High-level structure:

```text
boilerplate/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── api/
│   │       └── health/route.ts
│   ├── components/
│   │   └── ui/
│   │       ├── button.tsx
│   │       └── container.tsx
│   ├── features/
│   │   └── users/
│   │       ├── components/user-list.tsx
│   │       ├── lib/get-users.ts
│   │       └── types.ts
│   ├── lib/
│   │   ├── config.ts
│   │   ├── env.ts
│   │   └── fetcher.ts
│   └── styles/
│       └── globals.css
├── public/
│   └── favicon.ico
├── tests/
│   └── example.test.ts
├── package.json
├── tsconfig.json
├── next.config.mjs
├── .eslintrc.cjs
└── .prettierrc
```

Key boilerplate files are implemented under `nextjs/boilerplate` and are intended to serve as a universal folder structure template across projects.

---

## TypeScript & Tooling

- Use TypeScript by default for all new Next.js projects.
- Enable `strict` mode in `tsconfig.json` and keep it enabled.
- Use ESLint with `eslint-config-next` and project-specific rules.
- Use Prettier for consistent formatting and integrate it into CI.
- Run `next lint` and tests in CI; block merges on failures.

---

## Code Style

- Prefer function components with hooks; avoid class components.
- Use named exports for components and utilities where reasonable.
- Keep components small and focused; extract subcomponents when JSX grows too large.
- Use explicit types for props and return values on exported functions.
- Avoid `any`; use `unknown` and narrow when you must accept unknown data.

---

## Routing & Layout

- Use the `app/` router for new projects.
- Keep route definitions thin: render page-level components from `src/features` and `src/components`.
- Use route groups (e.g., `(marketing)`, `(dashboard)`) to organize complex apps by section.
- Define shared layouts (navigation, shell) in `layout.tsx` files instead of repeating wrappers.
- Use dynamic routes sparingly and name params descriptively (e.g., `[userId]` instead of `[id]`).

---

## Data Fetching

- Prefer server components for data fetching when possible.
- Use `fetch` with `next` options (e.g., caching, revalidation) instead of client-side fetching when SEO or performance benefits.
- For client-side state that depends on remote data, use a single data fetching abstraction (e.g., SWR, React Query) consistently.
- Keep data fetching logic in `lib/` or feature-specific `lib/` folders, not directly in UI components when complex.

---

## State Management

- Favor React’s built-in state and context for simple cases.
- Introduce external state libraries (Zustand, Redux, etc.) only when justified by complexity.
- Keep global state surface area small; prefer per-feature or per-route state.
- Do not use global mutable singletons for stateful logic.

---

## API Routes

- Implement server-only logic in `app/api/*/route.ts` files.
- Keep handlers thin: validate input, call domain/service functions, return structured responses.
- Return consistent JSON shapes and HTTP status codes across routes.
- Do not leak internal error details in responses.

---

## Error Handling

- Use Next.js error boundaries (`error.tsx`, `not-found.tsx`) for route-specific failures.
- Map domain or data layer errors to user-friendly messages at the page/feature level.
- Log server-side errors with enough context to debug (route, params, user where applicable).

---

## Testing

- Use a unit test framework (e.g., Jest, Vitest) for components and utilities.
- Use React Testing Library (or similar) for component tests.
- For E2E tests, use Playwright or Cypress in a separate `e2e/` folder.
- Keep tests close to the structure of `src/` (e.g., `tests/features/users` mirroring `src/features/users`).

---

## Performance

- Leverage built-in Next.js optimizations (image optimization, font optimization, caching, streaming).
- Avoid unnecessary client-side JavaScript for purely static content.
- Use `React.lazy`/dynamic imports to code-split heavy components.
- Measure before optimizing using Lighthouse and Next.js analytics.

---

## Environment & Configuration

- Store environment variables in `.env*` files and access them via a typed `env` helper.
- Separate public and server-only variables (`NEXT_PUBLIC_` prefix for public).
- Do not access `process.env` directly in many places; centralize through `src/lib/env.ts`.

---

## Documentation

- Keep a project-level `README` up to date with setup, scripts, and deployment notes.
- Document feature boundaries and shared patterns (e.g., how to add a new route or feature) in a short architecture doc.
- Treat docs as part of the development process, not an afterthought.
