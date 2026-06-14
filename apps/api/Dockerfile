# ─────────────────────────────────────────────────────────────────────────────
# Backend Dockerfile — FastAPI (Python 3.12)
# Multi-stage build: builder → runner
# ─────────────────────────────────────────────────────────────────────────────

# ── Stage 1: Dependency builder ───────────────────────────────────────────────
FROM python:3.12-slim AS builder

WORKDIR /app

# Install build tools
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Copy and install production dependencies only
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir --prefix=/install -r requirements.txt

# ── Stage 2: Production runner ────────────────────────────────────────────────
FROM python:3.12-slim AS runner

WORKDIR /app

# Security: run as non-root user
# Also install wget for the HEALTHCHECK — curl is NOT present in python:3.12-slim
RUN groupadd --system --gid 1001 appgroup && \
    useradd --system --uid 1001 --gid appgroup appuser && \
    apt-get update && apt-get install -y --no-install-recommends wget && \
    rm -rf /var/lib/apt/lists/*

# Copy installed packages from builder
COPY --from=builder /install /usr/local

# Copy application source
COPY --chown=appuser:appgroup . .

USER appuser

EXPOSE 8000

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONPATH=/app

# wget is available (installed above). curl is NOT present in python:3.12-slim —
# using curl here would make the container permanently report as unhealthy.
HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
    CMD wget -qO- http://localhost:8000/api/v1/health || exit 1

# Single worker: uvicorn's --workers > 1 disables the lifespan protocol.
# For multi-worker production deployments, use gunicorn with UvicornWorker instead.
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
