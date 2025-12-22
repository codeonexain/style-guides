# FastAPI Style Guide

*A practical, opinionated approach to building FastAPI services*

## Table of Contents

1. General Principles
2. Project Structure
3. Boilerplate Skeleton
4. Python & Tooling
5. Code Style
6. Configuration & Settings
7. Application Startup
8. Routers & Endpoints
9. Request & Response Models
10. Dependency Injection
11. Error Handling
12. Validation & Security
13. Database & Persistence
14. Background Tasks & Scheduling
15. Testing
16. Logging & Observability
17. Performance
18. Documentation

---

## 1. General Principles

- Prefer clear, explicit code over clever one‑liners.
- Treat the API contract (request/response models and status codes) as stable, versioned interfaces.
- Keep business logic independent from FastAPI where possible (pure Python services).
- Fail fast in development; fail predictably and safely in production.
- Favor composition over inheritance for services and utilities.

---

## 2. Project Structure

Use a modular, package‑based layout instead of a single `main.py` file.

Recommended high‑level layout:

- `app/`
  - `core/` – settings, configuration, app factory, security, logging.
  - `api/` – routers grouped by version and domain (e.g., `v1/users.py`).
  - `schemas/` – Pydantic models for requests and responses.
  - `models/` – ORM models and database metadata.
  - `repositories/` – data access abstractions.
  - `services/` – business logic and orchestration.
  - `workers/` – background jobs, schedulers.
- `tests/` – tests mirroring the `app/` structure.
- `migrations/` – database migrations (Alembic), if used.

Prefer feature or domain-based grouping (users, orders, auth) over purely technical grouping when the project grows.

---

## 3. Boilerplate Skeleton

A minimal FastAPI boilerplate is provided in `Fast API/boilerplate`. Use it as a universal starting point for new services.

High-level structure:

```text
boilerplate/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── logging.py
│   │   └── security.py
│   ├── api/
│   │   ├── __init__.py
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── router.py
│   │       └── users.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   └── users.py
│   ├── models/
│   │   ├── __init__.py
│   │   └── user.py
│   ├── repositories/
│   │   ├── __init__.py
│   │   └── users.py
│   ├── services/
│   │   ├── __init__.py
│   │   └── users.py
│   └── workers/
│       ├── __init__.py
│       └── tasks.py
├── tests/
│   ├── __init__.py
│   ├── conftest.py
│   ├── test_health.py
│   └── api/
│       └── v1/
│           └── test_users.py
├── migrations/
│   └── .keep
├── pyproject.toml
├── .env.example
└── .pre-commit-config.yaml
```

Copy `boilerplate/` to start a new service, then adjust names and settings to your project.

---

## 4. Python & Tooling

- Use Python 3.10+ and type hints everywhere.
- Use a single dependency manager (e.g., `poetry` or `pip` + `pyproject.toml`).
- Enforce formatting with `black` and organize imports with `isort`.
- Use a linter (`ruff` or `flake8`) and a type checker (`mypy` or `pyright`) in CI.
- Configure `pre-commit` to run formatters and linters on changed files.

---

## 5. Code Style

- Follow PEP 8 and PEP 257 (docstrings) where appropriate.
- Type-hint all public functions, including endpoints and dependencies.
- Keep route handlers thin:
  - Validate and parse input.
  - Call services.
  - Return mapped response models.
- Put domain logic into `services/` and `repositories/`, not into routers or models.

---

## 6. Configuration & Settings

- Centralize configuration in a Pydantic settings class (`BaseSettings`).
- Read environment variables via settings, not directly from `os.environ` spread throughout the code.
- Keep separate logical groups (app, database, security) in a single settings object.
- Use `.env` only for local development; use real environment variables in deployed environments.

---

## 7. Application Startup

- Use an app factory (`create_app()`) instead of instantiating `FastAPI` at import time when possible.
- Configure routers, middleware, CORS, and exception handlers in the app factory.
- Use lifespan events to initialize shared resources (DB, caches, HTTP clients).
- Avoid heavy work when importing modules.

---

## 8. Routers & Endpoints

- Group routes by domain (`users`, `auth`, `orders`) and version under `app/api/v1/`.
- Use `APIRouter` for each domain and include them in a versioned root router.
- Always specify `response_model` for endpoints returning JSON bodies.
- Use appropriate status codes and avoid overuse of `200 OK`.
- Avoid returning bare dicts; prefer typed response models.

---

## 9. Request & Response Models

- Use Pydantic models for all request bodies and responses.
- Separate input and output models when fields differ (e.g., hide passwords in responses).
- Use descriptive names like `UserCreate`, `UserUpdate`, `UserRead`.
- Use field types like `EmailStr`, `constr`, `conint` for validation whenever possible.

---

## 10. Dependency Injection

- Use FastAPI dependencies to provide shared objects (settings, DB session, services).
- Keep dependencies small and composable; avoid doing heavy work at import time.
- Use class-based dependencies for stateful or configuration-heavy components.

---

## 11. Error Handling

- Use `HTTPException` for HTTP-layer errors.
- Create custom exception types for domain errors and map them to HTTP responses in exception handlers.
- Return consistent error shapes across the API.
- Log unexpected errors with enough context but without leaking secrets.

---

## 12. Validation & Security

- Rely on Pydantic validation for structure and types; add custom validators only where necessary.
- Use modern password hashing (e.g., `bcrypt`) and never store raw passwords.
- Keep authentication and authorization logic in dedicated services and dependencies.
- Configure CORS and security headers appropriately per environment.

---

## 13. Database & Persistence

- Keep ORM models in `models/` and hide them behind repository interfaces where practical.
- Use transactions for multi-step writes that must succeed or fail together.
- Prefer async drivers/ORM when using async endpoints, or keep the stack fully sync.
- Track schema changes with migrations and apply them as part of deployment.

---

## 14. Background Tasks & Scheduling

- Use FastAPI `BackgroundTasks` for short, non-critical tasks only.
- For long-running or critical jobs, use a proper task queue (Celery, RQ, Dramatiq) in `workers/`.
- Design background tasks to be idempotent and observable (logs/metrics).

---

## 15. Testing

- Use `pytest` for unit and API tests.
- Provide fixtures for the app, client, and database.
- Write unit tests for services and repositories; write API tests for routers.
- Use a disposable or in-memory database for tests; do not use production data.

---

## 16. Logging & Observability

- Configure a consistent logging setup in `core/logging.py` and call it at startup.
- Use structured logging where possible.
- Include request context (path, method, trace ID) in logs.

---

## 17. Performance

- Avoid blocking calls in async endpoints; offload to threads or workers if needed.
- Paginate list endpoints and avoid unbounded queries.
- Profile performance issues before optimizing.

---

## 18. Documentation

- Keep OpenAPI metadata (title, description, version) up to date.
- Use summaries and tags on routes for better generated docs.
- Maintain a project `README` with setup, run, and deploy instructions.
