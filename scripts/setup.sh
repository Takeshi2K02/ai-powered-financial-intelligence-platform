#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# Development setup script
# Runs from the repository root.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "🚀 Setting up AI Financial Intelligence Platform..."
echo "📁 Repo root: $REPO_ROOT"

# ── Frontend ──────────────────────────────────────────────────────────────────
echo ""
echo "📦 Installing frontend dependencies..."
cd "$REPO_ROOT/apps/web"

if [ ! -f ".env.local" ]; then
    cp .env.example .env.local
    echo "✅ Created apps/web/.env.local from .env.example"
fi

npm install
echo "✅ Frontend dependencies installed"

# ── Backend ───────────────────────────────────────────────────────────────────
echo ""
echo "🐍 Setting up Python virtual environment..."
cd "$REPO_ROOT/apps/api"

if [ ! -d ".venv" ]; then
    python3.12 -m venv .venv
    echo "✅ Created virtual environment"
fi

.venv/bin/pip install --quiet --upgrade pip
.venv/bin/pip install --quiet -r requirements-dev.txt
echo "✅ Backend dependencies installed"

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created apps/api/.env from .env.example"
fi

# ── Summary ───────────────────────────────────────────────────────────────────
echo ""
echo "✨ Setup complete!"
echo ""
echo "To start development:"
echo "  Frontend:  cd apps/web && npm run dev        → http://localhost:3000"
echo "  Backend:   cd apps/api && source .venv/bin/activate && uvicorn main:app --reload"
echo "  Docker:    docker compose up --build"
echo ""
echo "API docs:    http://localhost:8000/docs"
echo "Health:      http://localhost:8000/api/v1/health"
