# Node.js (Express) Style Guide

*A practical, opinionated approach to building Node.js services with Express*

## Table of Contents

1. General Principles
2. Project Structure
3. Boilerplate Skeleton
4. TypeScript & Tooling
5. Code Style
6. Configuration & Environment
7. Routing & Controllers
8. Services & Business Logic
9. Models & Persistence
10. Middleware
11. Error Handling & Logging
12. Validation & Security
13. Testing
14. Documentation

---

## 1. General Principles

- Treat the framework (Express) as an I/O layer; keep core logic framework-agnostic where possible.
- Prefer explicit, typed code over dynamic shortcuts.
- Organize code by domain/feature, not just by technical layer.
- Keep configuration, environment, and infrastructure concerns separate from domain logic.

---

## 2. Project Structure

Use a `src/` root and separate app wiring from domain code.

Recommended high-level layout:

- `src/`
  - `app/` – Express app wiring (routes, middleware, error handling).
  - `routes/` – route definitions grouped by domain.
  - `controllers/` – HTTP controllers (request/response handling).
  - `services/` – business logic and orchestration.
  - `models/` – persistence models/entities.
  - `repositories/` – data access abstractions.
  - `config/` – environment and app configuration.
  - `middleware/` – reusable Express middleware.
  - `lib/` – utilities and helpers.
- `tests/` – unit and integration tests mirroring `src/`.
- `env/` – sample env files if needed (or `.env.example` in root).

---

## 3. Boilerplate Skeleton

A minimal Express + TypeScript boilerplate is provided in `nodejs/boilerplate`. Use it as a universal starting point for new services.

High-level structure:

```text
boilerplate/
├── src/
│   ├── index.ts
│   ├── app/app.ts
│   ├── routes/index.ts
│   ├── routes/user.routes.ts
│   ├── controllers/user.controller.ts
│   ├── services/user.service.ts
│   ├── models/user.model.ts
│   ├── repositories/user.repository.ts
│   ├── middleware/error.middleware.ts
│   ├── config/env.ts
│   ├── config/logger.ts
│   └── lib/http-error.ts
├── tests/
│   └── user.test.ts
├── package.json
├── tsconfig.json
├── .eslintrc.cjs
├── .prettierrc
└── .env.example
```

Copy this folder, rename the project in `package.json`, and extend the structure as your service grows.

---

## 4. TypeScript & Tooling

- Use TypeScript with `strict` mode enabled.
- Use ESLint with a Node + TypeScript config, plus Prettier for formatting.
- Run type checks, lint, and tests in CI; block merges on failures.

---

## 5. Code Style

- Prefer small, focused modules over large files.
- Export named functions and classes where practical.
- Keep controllers thin: they should delegate to services and handle HTTP mapping only.

---

## 6. Configuration & Environment

- Centralize env parsing in `config/env.ts`.
- Do not access `process.env` directly throughout the code; use typed config instead.
- Provide an `.env.example` documenting required variables.

---

## 7. Routing & Controllers

- Group routes by domain (e.g., `user.routes.ts`).
- Controllers should:
  - Validate/parse input.
  - Call services.
  - Map results to HTTP responses and status codes.

---

## 8. Services & Business Logic

- Place core use cases and business rules in `services/`.
- Services should not depend directly on Express; they should accept plain data and return results/errors.

---

## 9. Models & Persistence

- Keep data models (ORM schemas, interfaces) in `models/`.
- Use repositories to encapsulate persistence details.

---

## 10. Middleware

- Implement cross-cutting concerns as middleware (logging, auth, request ID, etc.).
- Keep middleware small and composable.

---

## 11. Error Handling & Logging

- Use a central error-handling middleware.
- Represent operational errors via a typed `HttpError` or similar.
- Log errors with enough context but avoid leaking secrets.

---

## 12. Validation & Security

- Validate request bodies/params using a library (e.g., Zod, Joi, Yup) in controllers or dedicated middleware.
- Apply security best practices (helmet, rate limiting at the edge, careful CORS configuration).

---

## 13. Testing

- Use a test runner (Vitest/Jest) and supertest or similar for HTTP tests.
- Write unit tests for services and repositories; write integration tests for routes.

---

## 14. Documentation

- Keep a project `README` describing setup, scripts, and deployment.
- Document how to add new routes, controllers, and services.
