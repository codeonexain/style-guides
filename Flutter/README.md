# Flutter Style Guide

*A practical, opinionated approach to building Flutter applications*

## Table of Contents

1. [General Principles](#general-principles)
1. [Project Structure](#project-structure)
1. [Boilerplate Skeleton](#boilerplate-skeleton)
1. [Dart & Tooling](#dart--tooling)
1. [Code Style](#code-style)
1. [Widgets & Composition](#widgets--composition)
1. [State Management](#state-management)
1. [Networking & Data](#networking--data)
1. [Error Handling](#error-handling)
1. [Navigation](#navigation)
1. [Theming & Design](#theming--design)
1. [Testing](#testing)
1. [Localization](#localization)
1. [Performance](#performance)
1. [Documentation](#documentation)

---

## General Principles

- Prefer small, composable widgets over large, monolithic ones.
- Keep business logic and side effects out of UI widgets whenever possible.
- Make state flow explicit and predictable; avoid hidden, mutable globals.
- Treat API contracts and models as stable interfaces shared with backend teams.
- Optimize for readability and maintainability over clever one‑liners.

---

## Project Structure

- Use a feature‑first structure rather than purely layer‑based folders.
- Recommended high‑level layout:
  - `lib/`
    - `src/`
      - `app/` – root `App` widget, routing, themes.
      - `core/` – utilities shared across features (errors, widgets, services).
      - `config/` – environment/flavor configuration, constants.
      - `features/` – one folder per feature (e.g., `auth`, `home`, `profile`).
  - `test/` – unit and widget tests.
  - `integration_test/` – end‑to‑end flows.
  - `assets/` – images, fonts, etc.
  - `l10n/` – localization ARB files.
  - `pubspec.yaml` – dependencies and assets.
- Inside each feature folder, group by responsibility:
  - `presentation/` – widgets, pages, UI state.
  - `application/` – controllers, blocs, notifiers, view models.
  - `domain/` – entities, value objects, repositories.
  - `infrastructure/` – data sources, DTOs, API clients.

---

## Boilerplate Skeleton

A minimal Flutter app skeleton is provided in `flutter/boilerplate`. Use it as a starting point for new apps and adjust as needed.

High‑level structure:

```text
boilerplate/
├── lib/
│   ├── main.dart
│   └── src/
│       ├── app/
│       │   ├── app.dart
│       │   └── router.dart
│       ├── config/
│       │   └── environment.dart
│       ├── core/
│       │   ├── widgets/
│       │   │   └── app_scaffold.dart
│       │   └── errors/app_exception.dart
│       └── features/
│           └── home/
│               ├── presentation/home_page.dart
│               └── application/home_controller.dart
├── test/
│   └── widget_test.dart
├── integration_test/
│   └── app_test.dart
├── assets/
│   └── images/.gitkeep
├── l10n/
│   └── app_en.arb
├── pubspec.yaml
└── analysis_options.yaml
```

Key boilerplate files are implemented under `flutter/boilerplate` and are intended to compile and run as a simple example app.

---

### MVC + Services/Network Skeleton

For teams preferring an explicit MVC + services structure, an additional starter is provided in `flutter/boilerplate_mvc`.

High-level structure:

```text
boilerplate_mvc/
├── lib/
│   ├── main.dart
│   ├── models/            # Data models/entities
│   ├── screens/           # Screens and widgets (UI)
│   ├── controllers/       # View controllers / presentation logic
│   ├── services/          # Business logic, orchestration
│   ├── network/           # API client, endpoints
│   ├── utils/             # Utilities and helpers
│   └── constants/         # App-wide constants
└── pubspec.yaml
```

Key example files under `flutter/boilerplate_mvc`:
- `lib/models/` – core entities such as `User`.
- `lib/screens/` – UI widgets such as `HomeScreen`.
- `lib/controllers/` – controllers like `HomeController` coordinating view state.
- `lib/services/` – services (e.g., `AuthService`) implementing domain use cases.
- `lib/network/` – `ApiClient` and `Endpoints` for HTTP access.
- `lib/utils/` – helpers such as simple validators.
- `lib/constants/` – shared constants (app name, routes, etc.).

Use this variant when you want folders to clearly communicate MVC + service and network boundaries.

---

## Dart & Tooling

- Use the latest stable Flutter SDK unless otherwise specified by the project.
- Enforce formatting with `dart format` (or IDE integration) across the entire codebase.
- Enable static analysis with `analysis_options.yaml` and treat warnings as errors in CI where possible.
- Prefer the official `flutter_lints` as a base and customize per team needs.
- Use `melos` or similar tooling for multi‑package workspaces when the app grows.

---

## Code Style

- Follow the official Dart style guidelines for naming and formatting.
- Use `final` for values that are assigned once; avoid mutable state unless required.
- Prefer `const` widgets where possible to improve performance and clarity.
- Avoid deep widget trees in a single build method; extract private widgets for clarity.
- Keep business logic out of `build` methods; use controllers/notifiers and listen via widgets.

---

## Widgets & Composition

- Build UI hierarchies from small, reusable widgets.
- Prefer stateless widgets by default; use stateful widgets only when local ephemeral state is required.
- Use composition rather than inheritance for building reusable UI components.
- Keep `build` methods side‑effect free; do not trigger navigation, network calls, or state changes directly in `build`.
- Place cross‑cutting layout patterns (e.g., common `Scaffold`, responsive wrappers) in `core/widgets`.

---

## State Management

- Choose a single primary state management approach per app (e.g., Riverpod, Bloc, Provider) and use it consistently.
- Keep state close to where it is used but high enough to avoid prop‑drilling.
- Separate immutable state models from controllers/notifiers that modify that state.
- Model state explicitly (e.g., `loading`, `data`, `error`) rather than using nullable fields and flags.
- Avoid global singletons for state; prefer dependency injection or scoped providers.

---

## Networking & Data

- Centralize HTTP clients and data sources in `infrastructure` layers.
- Use typed models (DTOs) for decoding/encoding JSON instead of dynamic maps.
- Keep domain models separate from raw API DTOs to avoid coupling UI to server changes.
- Handle timeouts, retries, and connectivity errors explicitly.
- Avoid placing networking logic directly in widgets.

---

## Error Handling

- Define app‑level exceptions (e.g., `AppException`) and map low‑level errors to them.
- Surface user‑friendly error messages from domain/application layers, not from widgets.
- Log unexpected errors with enough context to debug (screen, user action, environment).
- Avoid swallowing exceptions; if you must ignore, document why.

---

## Navigation

- Prefer a single routing abstraction (e.g., `go_router`, `auto_route`, or Navigator 2.0) across the app.
- Define all routes in one place (e.g., `router.dart`) with typed route configurations.
- Pass only the data required between screens; avoid large, mutable objects as arguments.
- Handle deep links and initial routes consistently.

---

## Theming & Design

- Centralize theme configuration in `app/` (colors, typography, shapes).
- Support light and dark themes where required.
- Use semantic color names (e.g., `primary`, `error`) rather than hard‑coding hex values in widgets.
- Keep design tokens (spacing, radii, etc.) in a single place.

---

## Testing

- Use `flutter test` for unit/widget tests and `flutter test integration_test` for E2E flows.
- Write widget tests for critical screens and flows.
- Mock or fake external dependencies (network, storage) in tests.
- Keep tests deterministic; avoid relying on real time or randomness without control.

---

## Localization

- Use Flutter’s built‑in localization tooling (`l10n/` and ARB files) or an agreed package.
- Keep all user‑facing strings out of code where localization is required.
- Use clear, stable keys in ARB files.

---

## Performance

- Use `const` constructors and widgets whenever possible.
- Avoid unnecessary rebuilds by splitting widgets and using selectors/providers.
- Only perform heavy work off the UI thread (isolates or background services) when needed.
- Profile performance using Flutter DevTools when optimizing.

---

## Documentation

- Keep `README` and setup instructions updated in the project root.
- Document architectural decisions (state management choice, navigation approach, layering) in a short ADR or architecture doc.
- Use inline documentation for complex widgets and public APIs.
