# React Style Guide

*A practical, opinionated approach to building React applications*

## Table of Contents

1. [General Principles](#general-principles)
1. [Project Structure](#project-structure)
1. [Universal Folder Structure](#universal-folder-structure)
1. [TypeScript & Tooling](#typescript--tooling)
1. [Code Style](#code-style)
1. [Components & Props](#components--props)
1. [State Management](#state-management)
1. [Data Fetching](#data-fetching)
1. [Routing](#routing)
1. [Error Handling](#error-handling)
1. [Testing](#testing)
1. [Performance](#performance)
1. [Environment & Configuration](#environment--configuration)
1. [Documentation](#documentation)

---

## General Principles

- Prefer small, focused components over large, monolithic ones.
- Keep business and side-effect logic out of presentational components when possible.
- Make data and state flow explicit; avoid implicit coupling via globals.
- Optimize for readability and consistency over clever abstractions.
- Co-locate code by feature, not by technical layer only.

---

## Project Structure

- Use a `src/` root with clear separation between app shell, features, shared UI, and utilities.
- Recommended high-level layout:
  - `src/`
    - `app/` – application shell, providers, routing, global layout.
    - `features/` – feature folders (e.g., `auth`, `todos`, `dashboard`).
    - `components/` – reusable, shared UI components (buttons, layouts, forms).
    - `lib/` – utilities, API clients, hooks shared across features.
    - `styles/` – global styles, design tokens.
  - `tests/` – colocated or mirrored test structure.
  - `public/` – static assets.
  - `package.json`, `tsconfig.json`, `vite.config.ts` – configuration.
- Inside each `src/features/<feature>` folder, use:
  - `components/` – feature-specific UI.
  - `lib/` – feature-specific hooks, services, helpers.
  - `types.ts` – feature types/interfaces.

---

## Universal Folder Structure

A minimal React + TypeScript + Vite skeleton is provided in `react/boilerplate`. Use it as a starting point for new apps.

High-level structure:

```text
boilerplate/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── app/
│   │   ├── providers.tsx
│   │   └── router.tsx
│   ├── components/
│   │   ├── layout/Container.tsx
│   │   └── ui/Button.tsx
│   ├── features/
│   │   └── counter/
│   │       ├── components/Counter.tsx
│   │       ├── lib/useCounter.ts
│   │       └── types.ts
│   ├── lib/
│   │   ├── apiClient.ts
│   │   └── config.ts
│   └── styles/
│       └── global.css
├── public/
│   └── favicon.ico
└── tests/
    └── App.test.tsx
```

Key boilerplate files are implemented under `react/boilerplate` and intended as a universal folder structure template.

---

## TypeScript & Tooling

- Use TypeScript for all new React codebases.
- Enable `strict` mode in `tsconfig.json` and keep it enabled.
- Use ESLint with a React + TypeScript config.
- Use Prettier for formatting and integrate it into CI.
- Prefer Vite for new projects (fast dev server, simple config).

---

## Code Style

- Use function components with hooks; avoid class components in new code.
- Use named exports for most components and utilities.
- Keep components small; extract subcomponents when JSX becomes complex.
- Explicitly type component props and return values for exported functions.
- Avoid `any`; use `unknown` and proper narrowing where necessary.

---

## Components & Props

- Distinguish between presentational (UI-only) and container (logic + wiring) components.
- Prefer composition over inheritance.
- Avoid deeply nested prop drilling; use context or state management where appropriate.
- Use semantic HTML and accessible components (ARIA attributes, keyboard handling).

---

## State Management

- Start with React’s local state and context.
- Introduce external state libraries (Redux, Zustand, Jotai, etc.) only when complexity justifies it.
- Keep global state surface area small; favor feature-scoped state.
- Model async and remote state explicitly (e.g., `idle`, `loading`, `success`, `error`).

---

## Data Fetching

- Use a single data-fetching abstraction per app (e.g., React Query, SWR) rather than ad-hoc `fetch` calls everywhere.
- Keep data fetching logic in hooks (`useX`) inside `lib/` or feature `lib/` folders.
- Separate UI concerns from data concerns: components call hooks, hooks perform fetching.
- Handle loading, empty, and error states explicitly in UI.

---

## Routing

- Use `react-router` (or your chosen router) consistently across the app.
- Keep route configuration in `src/app/router.tsx`.
- Map routes to feature entry components rather than deeply nested UI.

---

## Error Handling

- Use error boundaries for catastrophic UI failures.
- Surface user-friendly error messages from hooks/services, not raw exceptions.
- Log unexpected errors with enough context (route, action, payload shape) for debugging.

---

## Testing

- Use Vitest or Jest for unit tests, plus React Testing Library for component tests.
- Test critical components and hooks (happy path + error states).
- Keep tests colocated or in a mirrored `tests/` folder.

---

## Performance

- Avoid unnecessary re-renders by splitting components and using memoization where appropriate.
- Use `React.memo`, `useMemo`, and `useCallback` to optimize only when profiling indicates issues.
- Lazy-load heavy routes/components with `React.lazy` and `Suspense`.

---

## Environment & Configuration

- Store environment variables in `.env*` files and access via `import.meta.env` (Vite).
- Use a typed config module in `src/lib/config.ts` for centralized configuration.

---

## Documentation

- Keep a project-level `README` with setup, scripts, and deployment notes.
- Document shared patterns (how to add a feature, where to put hooks/components) in a short architecture note.
- Treat documentation updates as part of normal development.
