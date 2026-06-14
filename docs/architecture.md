# Architecture Decision Records

## ADR-001: Monorepo with apps/ + packages/ + services/ layout

**Date**: 2024  
**Status**: Accepted

### Context
The platform requires a frontend (Next.js), backend API (FastAPI), shared types, and future AI microservices. We need a structure that scales without becoming a monolith.

### Decision
Adopt a monorepo with three top-level namespaces:
- `apps/` — deployable applications (web, api)
- `packages/` — shared libraries (shared-types, ui)
- `services/` — future microservices (ai-engine)

### Consequences
- **Positive**: Shared TypeScript types without duplication; easy cross-service refactoring; single CI/CD context.
- **Negative**: Slightly more complex tooling setup than a simple frontend/backend split.

---

## ADR-002: Application Factory Pattern (FastAPI)

**Date**: 2024  
**Status**: Accepted

### Context
FastAPI apps created at module-level can make testing difficult (startup side effects run before tests configure mocks).

### Decision
Use an Application Factory (`create_app()`) that returns a configured FastAPI instance. The `app` variable at module level calls `create_app()` once for production use.

### Consequences
- Tests can call `create_app()` and inject test dependencies cleanly.
- Lifespan events are co-located in one place.

---

## ADR-003: Pydantic-Settings for Configuration

**Date**: 2024  
**Status**: Accepted

### Context
Environment variables need type validation, default values, and a single access point.

### Decision
Use `pydantic-settings` with a `Settings` class cached via `@lru_cache`. All modules import `settings` from `app.core.config` — never `os.environ` directly.

### Consequences
- Misconfigured environments fail at startup with clear error messages.
- Environment variables are fully typed and validated.
