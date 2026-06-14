/**
 * Typed API client for communicating with the FastAPI backend.
 *
 * Provides a consistent interface for all HTTP operations including
 * automatic JSON serialisation, error normalisation, and base URL injection.
 *
 * Usage:
 *   import { apiClient } from "@/lib/api/client"
 *   const health = await apiClient.get<HealthResponse>("/api/v1/health")
 */

import { env } from "@/config/env";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  data: T;
  status: number;
  ok: boolean;
}

export interface ApiErrorPayload {
  detail?: string;
  error_code?: string;
  message?: string;
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly errorCode: string,
    message: string,
    public readonly detail?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function buildUrl(path: string): string {
  const base = env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, "");
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalised}`;
}

async function parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
  if (!response.ok) {
    let payload: ApiErrorPayload = {};
    try {
      payload = await response.json();
    } catch {
      // Non-JSON error body
    }
    throw new ApiError(
      response.status,
      payload.error_code ?? "UNKNOWN_ERROR",
      payload.message ?? payload.detail ?? "Request failed",
      payload,
    );
  }

  const data = (await response.json()) as T;
  return { data, status: response.status, ok: true };
}

// ── Client ────────────────────────────────────────────────────────────────────

export const apiClient = {
  async get<T>(
    path: string,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    const response = await fetch(buildUrl(path), {
      method: "GET",
      headers: { "Content-Type": "application/json", ...options?.headers },
      ...options,
    });
    return parseResponse<T>(response);
  },

  async post<T>(
    path: string,
    body: unknown,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    const response = await fetch(buildUrl(path), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...options?.headers },
      body: JSON.stringify(body),
      ...options,
    });
    return parseResponse<T>(response);
  },

  async put<T>(
    path: string,
    body: unknown,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    const response = await fetch(buildUrl(path), {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...options?.headers },
      body: JSON.stringify(body),
      ...options,
    });
    return parseResponse<T>(response);
  },

  async patch<T>(
    path: string,
    body: unknown,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    const response = await fetch(buildUrl(path), {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...options?.headers },
      body: JSON.stringify(body),
      ...options,
    });
    return parseResponse<T>(response);
  },

  async delete<T>(
    path: string,
    options?: RequestInit,
  ): Promise<ApiResponse<T>> {
    const response = await fetch(buildUrl(path), {
      method: "DELETE",
      headers: { "Content-Type": "application/json", ...options?.headers },
      ...options,
    });
    return parseResponse<T>(response);
  },
};
