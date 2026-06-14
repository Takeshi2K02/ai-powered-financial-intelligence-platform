-- ─────────────────────────────────────────────────────────────────────────────
-- Database initialisation script (local dev only)
-- This runs when the PostgreSQL container starts for the first time.
--
-- In production, schema is managed via Supabase migrations and Alembic.
-- ─────────────────────────────────────────────────────────────────────────────

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- For full-text search support

-- Future tables will be created via Alembic migrations
-- This file is intentionally minimal — a placeholder for dev bootstrap only.

-- Helpful diagnostic
SELECT 'Database initialised successfully' AS status;
