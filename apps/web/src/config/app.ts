/**
 * Application-level constants.
 *
 * Centralises strings, limits, and configuration values that are
 * referenced across multiple modules. Do NOT put secrets here.
 */

export const APP_CONFIG = {
  name: "AI Financial Intelligence Platform",
  shortName: "FinAI",
  description:
    "Enterprise-grade AI-powered financial intelligence platform leveraging RAG and Agentic AI.",
  version: process.env.NEXT_PUBLIC_APP_VERSION ?? "0.1.0",
} as const;

export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  reports: "/reports",
  analytics: "/analytics",
  portfolio: "/portfolio",
  login: "/login",
  register: "/register",
} as const;

export const API_ROUTES = {
  health: "/api/v1/health",
  // Feature routes added here as the platform grows
} as const;

export const PAGINATION_DEFAULTS = {
  page: 1,
  pageSize: 20,
  maxPageSize: 100,
} as const;
