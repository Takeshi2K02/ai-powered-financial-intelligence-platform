# AI-Powered Financial Intelligence Platform

> Enterprise-grade AI platform for RAG-powered financial analytics, agentic AI workflows, and intelligent document analysis.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.12+-3776AB?logo=python&logoColor=white)](https://python.org)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)

---

## Overview

This platform ingests financial documents (annual reports, earnings disclosures, SEC filings), processes them through an AI pipeline powered by **Gemini via Vertex AI**, stores embeddings in **Pinecone**, and surfaces actionable insights through a modern **Next.js** interface.

### Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Shadcn UI |
| Backend | FastAPI, Python 3.12+, SQLAlchemy (async) |
| Database | Supabase (PostgreSQL) |
| Vector DB | Pinecone |
| LLM | Gemini API via Vertex AI |
| Storage | Azure Blob Storage |
| Cloud | Azure |
| Containers | Docker, Docker Compose |

---

## Repository Structure

```
ai-powered-financial-intelligence-platform/
├── apps/
│   ├── web/                     # Next.js 15 frontend (App Router)
│   │   ├── src/
│   │   │   ├── app/             # App Router pages and layouts
│   │   │   ├── components/      # Reusable UI components (ui/, layout/, shared/)
│   │   │   ├── features/        # Feature-based modules (dashboard, reports, etc.)
│   │   │   ├── lib/             # API client, utilities
│   │   │   ├── hooks/           # Custom React hooks
│   │   │   ├── config/          # App config + environment validation (Zod)
│   │   │   ├── types/           # Shared TypeScript types
│   │   │   └── styles/          # Global CSS
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── .env.example
│   │
│   └── api/                     # FastAPI backend
│       ├── app/
│       │   ├── api/v1/          # Versioned route handlers
│       │   │   └── endpoints/   # Endpoint modules (health, documents, etc.)
│       │   ├── core/            # Config, logging, exceptions, handlers
│       │   ├── db/              # Database session, base repository, migrations
│       │   ├── services/        # Business logic / application services
│       │   ├── models/          # SQLAlchemy ORM models
│       │   ├── schemas/         # Pydantic request/response schemas
│       │   ├── dependencies/    # FastAPI DI providers
│       │   └── utils/           # Utility functions
│       ├── tests/
│       ├── main.py              # App factory + ASGI entry point
│       ├── Dockerfile
│       ├── requirements.txt
│       └── .env.example
│
├── packages/
│   └── shared-types/            # Shared TypeScript types (@finai/shared-types)
│
├── services/
│   └── ai-engine/               # Future: RAG, agents, embeddings microservice
│
├── infrastructure/
│   └── docker/                  # Additional Docker configs
│
├── docs/                        # Architecture docs, ADRs
├── scripts/
│   └── db/init.sql              # Dev DB bootstrap
├── docker-compose.yml
└── README.md
```

---

## Repository Structure Rationale

The layout is not a cosmetic choice — every namespace boundary reflects a deliberate decision about **deployment independence**, **team ownership**, **dependency direction**, and **long-term growth**. This section explains the reasoning so that future contributors understand not just _what_ the structure is, but _why_ it was designed this way.

---

### Why a Monorepo?

The alternative is a polyrepo (one Git repository per service). For a platform at this scale that must evolve rapidly, polyrepo creates more friction than it solves:

| Concern | Polyrepo Problem | Monorepo Solution |
|---|---|---|
| Shared types | TypeScript types duplicated or published to a private registry | `packages/shared-types` imported directly, always in sync |
| Cross-service refactoring | A rename ripples across multiple repositories, PRs, and CI pipelines | One PR, one review, one atomic commit |
| Developer onboarding | Clone N repos, configure N environments | Clone once, one `scripts/setup.sh` |
| CI/CD | Each repo needs its own pipeline configuration | Path-filtered workflows in a single `.github/workflows/` directory |

The monorepo gives the **velocity of a single project** while preserving the **deployment independence of separate services** — because `apps/web` and `apps/api` each have their own `Dockerfile`, their own `package.json`/`requirements.txt`, and their own CI build step.

---

### Why `apps/` — Not `frontend/` and `backend/`?

A flat `frontend/` + `backend/` split is a common early-project shortcut, but it breaks the moment the platform grows beyond two processes. The `apps/` namespace is a **collection of independently deployable applications**, not a binary split:

```
apps/
├── web/        ← Next.js container → Azure Static Web Apps / App Service
├── api/        ← FastAPI container → Azure Container Apps
└── (future)
    ├── ingest/ ← Document ingestion worker → Azure Container Instance (batch)
    └── agent/  ← LangGraph agent server → Azure Container Apps
```

Each entry in `apps/` maps 1-to-1 with a Docker image and a deployment target. Adding a new deployable — say, a background ingestion worker — means creating `apps/ingest/` without changing the meaning of any existing directory. A flat `frontend/backend` layout cannot accommodate this without a disruptive rename.

---

### Why `apps/api/app/` — Three Levels Deep?

The `apps/api/` root is the **deployment unit** — it holds `main.py`, `Dockerfile`, `requirements.txt`, and `.env.example`. These are the files a CI pipeline or container runtime needs to see at the top level.

The `app/` package inside it is the **Python application module**. Separating them achieves three things:

1. **Clean ASGI entry point.** `uvicorn main:app` is unambiguous — `main.py` at the root imports from `app/` and constructs the `FastAPI` instance. Nothing else lives alongside it except deployment artefacts.

2. **Testability without import path hacks.** Tests import from `app.core.config`, `app.api.v1.endpoints.health`, etc. The `app` package is a proper Python package; pytest discovers it cleanly without `sys.path` manipulation.

3. **Mirrors the Python packaging convention.** When (not if) `apps/api` is extracted into its own deployable microservice or published as an internal package, `app/` is already structured as a valid Python package. No restructuring required.

The internal layout of `app/` follows **Clean Architecture** — dependency direction always flows inward, never outward:

```
API layer (app/api/)          ← HTTP boundary: routes, schemas
    ↓ depends on
Service layer (app/services/) ← Business logic, orchestration
    ↓ depends on
Repository layer (app/db/)    ← Data access, query abstraction
    ↓ depends on
Domain models (app/models/)   ← ORM entities, pure data definitions
```

This means the service layer has zero knowledge of FastAPI. The repository layer has zero knowledge of HTTP. When the RAG pipeline and agent workflows arrive, they plug into the service layer — not into route handlers — keeping the HTTP API thin and the business logic testable in isolation.

---

### Why `packages/` — Not Just Duplicating Types?

`packages/shared-types` exists because the FastAPI backend defines the contract (response shapes, error codes, pagination envelopes) and the Next.js frontend must consume it precisely. Without a shared package, there are two ways to keep them in sync — both are wrong:

- **Copy-paste**: Types diverge silently. A field renamed on the backend compiles fine on the frontend until runtime.
- **Code generation** (OpenAPI → TypeScript): Adds a code-gen step to CI, an extra toolchain dependency, and generated files to the repository.

`@finai/shared-types` is a lightweight third option: a TypeScript package in the same monorepo, imported by `apps/web`, co-evolved with `apps/api` in the same commit. There is no generation step and no divergence window.

As the platform matures, `packages/` will grow:

```
packages/
├── shared-types/    ← TypeScript interfaces mirroring FastAPI schemas
├── ui/              ← Shadcn-based design system for apps/web and future dashboards
└── config/          ← Shared ESLint/Prettier/TypeScript base configs
```

None of these packages are ever deployed independently. They are compile-time dependencies, tree-shaken into the consuming app's build.

---

### Why `services/` — Separate From `apps/`?

`services/ai-engine/` is a placeholder that makes an architectural statement: the AI pipeline is **not part of the API**. This distinction matters at scale.

The `apps/api` FastAPI service handles HTTP request/response cycles. It must be stateless, fast, and horizontally scalable. Embedding a RAG pipeline or LangGraph agent workflow directly into a route handler violates all three properties — LLM calls take seconds, agent graphs maintain state, and embedding pipelines are CPU/GPU bound.

The `services/` namespace is the designated home for **long-running, stateful, or compute-intensive processes** that the API delegates to asynchronously:

```
apps/api/                          services/ai-engine/
┌─────────────────────┐            ┌─────────────────────────────┐
│ POST /api/v1/query  │ ──task──▶  │ RAG pipeline                │
│ GET  /api/v1/jobs   │ ◀──result─ │   ├── embed (Pinecone)      │
│ GET  /api/v1/health │            │   ├── retrieve (Pinecone)   │
└─────────────────────┘            │   └── generate (Gemini)     │
                                   │ Agent workflows (LangGraph)  │
                                   │ Document ingestion           │
                                   └─────────────────────────────┘
```

Keeping them separate from day one means the AI engine can be:
- **Scaled independently** — more GPU replicas without scaling the API
- **Replaced independently** — swap LangChain for LlamaIndex without touching a route handler
- **Deployed independently** — on a GPU-enabled Azure Container Instance while the API runs on a standard App Service plan

---

### How the Namespaces Work Together

The dependency graph across the monorepo is intentionally one-directional:

```
apps/web  ──imports──▶  packages/shared-types
apps/api  ──(future)──▶  packages/shared-types (Python equivalent)

apps/web  ──HTTP──▶  apps/api  ──async task──▶  services/ai-engine
```

No package or service imports from an `apps/` directory. No `apps/` directory imports from another `apps/` directory. `infrastructure/` and `scripts/` are orchestration-only — they have no runtime code. This keeps the dependency graph acyclic and every component independently testable.

---

### Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | 20+ | [nvm](https://github.com/nvm-sh/nvm) |
| Python | 3.12+ | [pyenv](https://github.com/pyenv/pyenv) |
| Docker | Latest | [Docker Desktop](https://www.docker.com/products/docker-desktop) |
| Git | Latest | — |

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-powered-financial-intelligence-platform.git
cd ai-powered-financial-intelligence-platform
```

### 2. Frontend Setup

```bash
cd apps/web

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your values

# Start development server
npm run dev
```

Frontend available at: **http://localhost:3000**

### 3. Backend Setup

```bash
cd apps/api

# Create virtual environment
python3.12 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements-dev.txt

# Configure environment
cp .env.example .env
# Edit .env with your values

# Start development server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend available at: **http://localhost:8000**
API docs at: **http://localhost:8000/docs**
Health check: **http://localhost:8000/api/v1/health**

### 4. Docker (Full Stack)

```bash
# Start all services (builds images if needed)
docker compose up --build

# Run in background
docker compose up -d

# Start with dev tools (pgAdmin on port 5050)
docker compose --profile tools up -d

# View logs
docker compose logs -f api

# Stop everything
docker compose down
```

---

## Development Workflow

### Frontend Commands

```bash
cd apps/web
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # ESLint check
npm run type-check   # TypeScript check
npm run format       # Prettier format
```

### Backend Commands

```bash
cd apps/api
uvicorn main:app --reload    # Start dev server
pytest                       # Run tests
ruff check .                 # Lint
ruff format .                # Format
mypy app/                    # Type check
```

---

## Architecture

### Clean Architecture (Backend)

```
Route Handler → Schema Validation → Service Layer → Repository → Database
```

- **Schemas** (`app/schemas/`) — Pydantic request/response models
- **Services** (`app/services/`) — Business logic, orchestration
- **Repositories** (`app/db/repositories/`) — Data access layer
- **Models** (`app/models/`) — SQLAlchemy ORM models
- **Dependencies** (`app/dependencies/`) — FastAPI DI providers

### Feature-Based Architecture (Frontend)

```
app/ (routing) → features/ (business UI) → components/ (UI primitives) → lib/ (utilities)
```

- **`app/`** — Next.js App Router pages, layouts, API routes
- **`features/`** — Self-contained feature modules (dashboard, reports, analytics)
- **`components/`** — Shared, reusable UI components
- **`lib/`** — API client, utilities, and shared logic

---

## Environment Configuration

### Frontend (`apps/web/.env.local`)

| Variable | Description | Required |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | FastAPI backend URL | ✅ |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Auth setup |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key | Auth setup |

### Backend (`apps/api/.env`)

| Variable | Description | Required |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Auth setup |
| `PINECONE_API_KEY` | Pinecone vector DB key | RAG setup |
| `GOOGLE_CLOUD_PROJECT` | GCP project ID | AI setup |
| `GEMINI_MODEL_NAME` | Gemini model name | AI setup |
| `AZURE_STORAGE_ACCOUNT_NAME` | Azure storage account | Storage setup |

See `.env.example` files for the full list of variables.

---

## Roadmap

- [ ] **Authentication** — Supabase Auth integration
- [ ] **Document Ingestion** — PDF, XBRL, SEC filing parsers
- [ ] **RAG Pipeline** — Pinecone + Gemini retrieval-augmented generation
- [ ] **Agentic AI** — LangGraph financial analysis agents
- [ ] **Dashboard** — Real-time financial insights UI
- [ ] **Analytics** — Portfolio performance analytics
- [ ] **CI/CD** — GitHub Actions pipelines
- [ ] **Monitoring** — OpenTelemetry, Azure Monitor

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

MIT License — see [LICENSE](LICENSE) for details.
