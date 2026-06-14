"""
Health check schemas — request/response models for the health endpoint.
"""

from datetime import datetime
from enum import StrEnum

from pydantic import BaseModel, Field


class HealthStatus(StrEnum):
    OK = "ok"
    DEGRADED = "degraded"
    UNHEALTHY = "unhealthy"


class ComponentHealth(BaseModel):
    """Health status of an individual dependency."""

    name: str
    status: HealthStatus
    latency_ms: float | None = None
    detail: str | None = None


class HealthCheckResponse(BaseModel):
    """Top-level health check response schema."""

    status: HealthStatus = Field(description="Overall platform health")
    version: str = Field(description="Application version")
    environment: str = Field(description="Deployment environment")
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    components: list[ComponentHealth] = Field(
        default_factory=list,
        description="Individual component health statuses",
    )

    model_config = {"json_schema_extra": {"example": {
        "status": "ok",
        "version": "0.1.0",
        "environment": "development",
        "timestamp": "2024-01-01T00:00:00Z",
        "components": [],
    }}}
