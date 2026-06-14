"""
Health check endpoint — v1.

Returns the platform's operational status including the application version,
environment, and the health of individual components (DB, Pinecone, etc.).

Future: add real component ping checks (DB connection, Pinecone index, etc.)
"""

from datetime import datetime

from fastapi import APIRouter

from app.core.config import settings
from app.schemas.health import HealthCheckResponse, HealthStatus

router = APIRouter(tags=["Health"])


@router.get(
    "/health",
    response_model=HealthCheckResponse,
    summary="Platform health check",
    description=(
        "Returns the current health status of the platform and its dependencies. "
        "Use this endpoint for load balancer and container readiness probes."
    ),
    responses={
        200: {"description": "Platform is healthy"},
        503: {"description": "Platform is degraded or unhealthy"},
    },
)
async def health_check() -> HealthCheckResponse:
    return HealthCheckResponse(
        status=HealthStatus.OK,
        version="0.1.0",
        environment=settings.APP_ENV,
        timestamp=datetime.utcnow(),
        components=[
            # Future component checks added here:
            # ComponentHealth(name="database", status=HealthStatus.OK, latency_ms=12.3),
            # ComponentHealth(name="pinecone", status=HealthStatus.OK, latency_ms=45.6),
            # ComponentHealth(name="vertex_ai", status=HealthStatus.OK, latency_ms=88.1),
        ],
    )
