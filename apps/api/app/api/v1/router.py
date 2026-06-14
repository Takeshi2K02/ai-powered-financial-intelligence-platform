"""
API v1 router.

All v1 endpoints are registered here and then mounted on the main app
with the /api/v1 prefix. This makes versioning trivial — a v2 router
can be added alongside this one without touching existing routes.
"""

from fastapi import APIRouter

from app.api.v1.endpoints import health

api_v1_router = APIRouter()

# ── Register endpoint routers ─────────────────────────────────────────────────
api_v1_router.include_router(health.router)

# Future routers added here as features are implemented:
# from app.api.v1.endpoints import documents, analytics, agents, portfolios
# api_v1_router.include_router(documents.router, prefix="/documents")
# api_v1_router.include_router(analytics.router, prefix="/analytics")
# api_v1_router.include_router(agents.router, prefix="/agents")
# api_v1_router.include_router(portfolios.router, prefix="/portfolios")
