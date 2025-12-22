# Laravel (PHP) Style Guide

*A practical, opinionated approach to building Laravel applications*

## Table of Contents

1. [General Principles](#general-principles)
1. [Project Structure](#project-structure)
1. [Boilerplate Skeleton](#boilerplate-skeleton)
1. [PHP & Tooling](#php--tooling)
1. [Code Style](#code-style)
1. [Routing & Controllers](#routing--controllers)
1. [Requests & Validation](#requests--validation)
1. [Models, Domain & Repositories](#models-domain--repositories)
1. [Services & Business Logic](#services--business-logic)
1. [Resources & API Responses](#resources--api-responses)
1. [Error Handling](#error-handling)
1. [Queues, Events & Jobs](#queues-events--jobs)
1. [Configuration & Environment](#configuration--environment)
1. [Testing](#testing)
1. [Documentation](#documentation)

---

## General Principles

- Treat Laravel as the delivery mechanism (framework), not your domain.
- Keep controllers thin: delegate to services/use-cases instead of embedding business logic.
- Prefer explicit, type-hinted dependencies over container magic where possible.
- Favor feature/domain-based organization over purely layer-based folders.
- Keep configuration and environment concerns out of domain and application logic.

---

## Project Structure

- Start from the standard Laravel skeleton (`composer create-project laravel/laravel`).
- On top of the default structure, add a clear domain-driven organization under `app/`.
- Recommended high-level layout (only key/custom parts shown):
  - `app/`
    - `Domain/` – domain models, aggregates, value objects, repository contracts.
    - `Application/` – services, use cases, DTOs orchestrating domain logic.
    - `Http/`
      - `Controllers/` – HTTP controllers (API and web).
      - `Requests/` – form/API request validation classes.
      - `Resources/` – API resources and collections.
  - `routes/`
    - `api.php` – stateless API routes.
    - `web.php` – web routes.
  - `config/` – configuration; keep custom config here rather than scattering constants.
  - `database/` – migrations, seeders, factories.
  - `tests/` – unit and feature tests mirroring domain and HTTP/API layers.

---

## Boilerplate Skeleton

A minimal Laravel folder skeleton is provided in `laravel/boilerplate`. It is **not** a full Laravel installation, but a structure template to apply after running `composer create-project laravel/laravel`.

High-level structure:

```text
boilerplate/
├── app/
│   ├── Domain/
│   │   └── User/
│   │       ├── Models/User.php
│   │       └── Repositories/UserRepository.php
│   ├── Application/
│   │   └── User/
│   │       └── Services/UserService.php
│   └── Http/
│       ├── Controllers/API/V1/UserController.php
│       ├── Requests/UserStoreRequest.php
│       └── Resources/
│           ├── UserResource.php
│           └── UserCollection.php
├── routes/
│   └── api.php
├── config/
│   └── domain.php
└── tests/
    └── Feature/UserApiTest.php
```

Copy these folders/files into a real Laravel project and adjust namespaces to match your app (e.g., `App\\...`).

---

## PHP & Tooling

- Use at least PHP 8.1 for modern language features (readonly, enums, etc.).
- Follow PSR-12 coding standards.
- Use `php-cs-fixer` or `Laravel Pint` for automated formatting.
- Use `phpstan` or `psalm` for static analysis and run them in CI.
- Rely on Composer for dependency management; avoid global stateful libraries.

---

## Code Style

- Strict types (`declare(strict_types=1);`) at the top of PHP files where appropriate.
- Always type-hint parameters and return types in new code.
- Prefer constructor injection over method injection and facades; use facades only when they improve clarity and are testable.
- Keep methods small and focused; extract private methods for complex logic.

---

## Routing & Controllers

- Group API routes by version and domain in `routes/api.php`.
- Use route groups for versioning and common middleware (e.g., `auth:sanctum`).
- Controllers should be thin:
  - Validate input (via Form Requests).
  - Call application services/use cases.
  - Map domain/application results to resources.
- Use invokable controllers for simple single-action endpoints where it improves clarity.

---

## Requests & Validation

- Use Form Request classes under `app/Http/Requests` for validation.
- Keep validation rules close to the use case (e.g., `UserStoreRequest` for user creation).
- Use custom rules/validators only when built-in rules are insufficient and reuse them.

---

## Models, Domain & Repositories

- Keep Eloquent models in the domain layer (e.g., `App\\Domain\\User\\Models\\User`).
- Use repository interfaces for complex aggregates and data access boundaries.
- Avoid putting business logic in Eloquent models; delegate to services or domain methods.
- Use value objects for important concepts (e.g., Email, Money) instead of bare strings.

---

## Services & Business Logic

- Implement use cases and business rules in application services (e.g., `UserService`).
- Services should:
  - Accept DTOs/value objects.
  - Coordinate repositories and domain models.
  - Not know about HTTP, requests, or responses.

---

## Resources & API Responses

- Use API Resources (`JsonResource`) and Collections for JSON responses.
- Keep response shapes consistent across endpoints.
- Do not leak internal fields (password hashes, internal IDs) in resources.

---

## Error Handling

- Use exception handling to map domain/application errors to appropriate HTTP responses.
- Do not return raw exception messages to clients in production.
- Log unexpected errors with context (user ID where appropriate, route, payload shape).

---

## Queues, Events & Jobs

- Use events for decoupling side effects from core flows (e.g., `UserRegistered`).
- Use queued jobs for slow/IO-heavy tasks.
- Keep jobs small and idempotent where retries are possible.

---

## Configuration & Environment

- Store secrets and environment-specific values in `.env` files and environment variables.
- Expose them via `config/*.php` files; avoid accessing `env()` outside config.
- Create custom config files (e.g., `config/domain.php`) for domain-level settings.

---

## Testing

- Use PHPUnit and Laravel’s testing helpers.
- Write feature tests for HTTP endpoints (happy paths + error states).
- Write unit tests for services, value objects, and complex domain logic.
- Use in-memory or dedicated test databases; never use production data.

---

## Documentation

- Keep a project-level `README` describing setup, common commands, and deployment.
- Document domain boundaries and main flows in a short architecture note.
- Update docs alongside code changes that alter behavior or contracts.
