# Spring Boot Style Guide & Boilerplate

This folder contains an opinionated Spring Boot style guide and a minimal REST API boilerplate.

## Goals

- Consistent, layered architecture (API → service → persistence/domain).
- Clear separation of concerns and testability.
- Sensible defaults for configuration, error handling, and validation.

## Recommended Architecture

- `api` (web layer): Controllers, request/response DTOs.
- `domain` (core model): Entities and domain logic.
- `application` (services): Orchestration, business use cases.
- `infrastructure` (persistence/config): Repositories, Spring configuration.

Example package layout (under `src/main/java`):

- `com.example.boilerplate.api`
- `com.example.boilerplate.api.dto`
- `com.example.boilerplate.application`
- `com.example.boilerplate.domain`
- `com.example.boilerplate.infrastructure.persistence`
- `com.example.boilerplate.infrastructure.config`
- `com.example.boilerplate.infrastructure.error`

## Coding Guidelines

- Use constructor injection for all collaborators.
- Keep controllers thin: validation + mapping + delegating to services.
- Keep services stateless where possible; encapsulate business rules there.
- Prefer `@Service` + `@Transactional` on service layer rather than on controllers.
- Use DTOs for external API contracts, not entities.
- Use Bean Validation (`jakarta.validation`) annotations on DTOs.
- Centralize error handling with `@ControllerAdvice`.

## Boilerplate Project

See the `boilerplate/` folder for a minimal Maven-based Spring Boot application with:

- A `UserController` exposing `/api/users` endpoints.
- A `UserService` with simple in-memory storage.
- DTOs and domain model for `User`.
- Basic exception handling via `GlobalExceptionHandler`.
- Example tests using Spring Boot Test and MockMvc.

### Quickstart

From `SpringBoot/boilerplate`:

```bash
mvn spring-boot:run
```

Then call:

- `GET http://localhost:8080/api/users`
- `POST http://localhost:8080/api/users` with a JSON body like `{ "email": "user@example.com", "name": "User" }`.

You can copy this boilerplate as a starting point for new Spring Boot services and adapt package names and dependencies as needed.
