/**
 * Shared TypeScript types for the application.
 *
 * These types are used across features and should remain
 * free of feature-specific business logic.
 */

// ── Pagination ────────────────────────────────────────────────────────────────

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ── API ───────────────────────────────────────────────────────────────────────

export interface ApiError {
  status: number;
  errorCode: string;
  message: string;
}

// ── Common entity base ────────────────────────────────────────────────────────

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// ── User (stub — populated when auth is implemented) ──────────────────────────

export interface User extends BaseEntity {
  email: string;
  name: string | null;
  avatarUrl: string | null;
}

// ── Health ────────────────────────────────────────────────────────────────────

export interface HealthCheckResponse {
  status: "ok" | "degraded" | "unhealthy";
  version: string;
  environment: string;
  timestamp: string;
}

// ── Utility types ─────────────────────────────────────────────────────────────

/** Make all properties of T optional recursively */
export type DeepPartial<T> = T extends object
  ? { [P in keyof T]?: DeepPartial<T[P]> }
  : T;

/** Extract the resolved type from a Promise */
export type Awaited<T> = T extends Promise<infer U> ? U : T;

/** Create a type with only the specified keys of T */
export type PickPartial<T, K extends keyof T> = Omit<T, K> &
  Partial<Pick<T, K>>;
