"""
FastAPI application factory.

The `create_app()` function follows the Application Factory pattern:
it creates and configures the FastAPI instance without starting the server.
This makes the app fully testable — tests can call `create_app()` and
get a clean app instance without side effects.

Entry point: `uvicorn app.main:app --reload`
"""

from contextlib import asynccontextmanager
from collections.abc import AsyncGenerator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware

from app.api.v1.router import api_v1_router
from app.core.config import settings
from app.core.exceptions import AppError
from app.core.handlers import app_error_handler, unhandled_error_handler
from app.core.logging import configure_logging, get_logger

logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """
    Application lifespan context manager.

    Code before `yield` runs on startup.
    Code after `yield` runs on shutdown.
    """
    # ── Startup ────────────────────────────────────────────────────────────
    configure_logging()
    logger.info(
        "Starting %s [%s]",
        settings.APP_NAME,
        settings.APP_ENV.upper(),
    )

    # Future: initialise database connections, Pinecone client, etc.
    # await db_engine.connect()
    # await pinecone_client.init()

    yield

    # ── Shutdown ───────────────────────────────────────────────────────────
    logger.info("Shutting down %s", settings.APP_NAME)
    # Future: graceful cleanup
    # await db_engine.dispose()


def create_app() -> FastAPI:
    """Create and configure the FastAPI application."""

    app = FastAPI(
        title=settings.APP_NAME,
        description=(
            "Enterprise-grade AI-powered financial intelligence platform. "
            "Provides RAG, Agentic AI, document ingestion, and financial analytics APIs."
        ),
        version="0.1.0",
        docs_url="/docs" if not settings.is_production else None,
        redoc_url="/redoc" if not settings.is_production else None,
        openapi_url="/openapi.json" if not settings.is_production else None,
        lifespan=lifespan,
    )

    # ── Middleware ─────────────────────────────────────────────────────────
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.add_middleware(GZipMiddleware, minimum_size=1000)

    # ── Exception handlers ─────────────────────────────────────────────────
    app.add_exception_handler(AppError, app_error_handler)          # type: ignore[arg-type]
    app.add_exception_handler(Exception, unhandled_error_handler)   # type: ignore[arg-type]

    # ── Routers ────────────────────────────────────────────────────────────
    app.include_router(api_v1_router, prefix=settings.API_V1_PREFIX)

    return app


# ── ASGI application instance (used by uvicorn) ────────────────────────────────
app = create_app()
