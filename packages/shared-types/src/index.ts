/**
 * @finai/shared-types
 *
 * Shared TypeScript interfaces and types used across the monorepo.
 * Import from this package in any app or service that needs cross-package types.
 *
 * Usage:
 *   import type { HealthCheckResponse } from "@finai/shared-types"
 */

// ── Health ────────────────────────────────────────────────────────────────────

export interface HealthCheckResponse {
  status: "ok" | "degraded" | "unhealthy";
  version: string;
  environment: string;
  timestamp: string;
  components: ComponentHealth[];
}

export interface ComponentHealth {
  name: string;
  status: "ok" | "degraded" | "unhealthy";
  latency_ms?: number;
  detail?: string;
}

// ── Pagination ────────────────────────────────────────────────────────────────

export interface PaginationParams {
  page: number;
  page_size: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

// ── API error ─────────────────────────────────────────────────────────────────

export interface ApiErrorResponse {
  error_code: string;
  message: string;
  detail?: unknown;
}

// ── Base entity ───────────────────────────────────────────────────────────────

export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}
