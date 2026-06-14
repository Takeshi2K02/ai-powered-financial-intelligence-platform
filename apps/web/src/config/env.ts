/**
 * Environment variable validation using Zod.
 *
 * This module is the single source of truth for all env vars used by the
 * frontend. Import `env` instead of accessing `process.env` directly.
 *
 * Validation runs at module load time, so misconfigured envs fail fast
 * at startup rather than at runtime.
 */

import { z } from "zod";

const envSchema = z.object({
  // ── API ──────────────────────────────────────────────────────────────────
  NEXT_PUBLIC_API_BASE_URL: z
    .string()
    .url("NEXT_PUBLIC_API_BASE_URL must be a valid URL")
    .default("http://localhost:8000"),

  // ── Supabase ──────────────────────────────────────────────────────────────
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .url("NEXT_PUBLIC_SUPABASE_URL must be a valid URL")
    .optional(),

  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),

  // ── App ───────────────────────────────────────────────────────────────────
  NEXT_PUBLIC_APP_URL: z
    .string()
    .url()
    .default("http://localhost:3000"),

  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

/**
 * Parse and validate environment variables.
 * Throws a descriptive error during startup if any required var is missing.
 */
function parseEnv() {
  const result = envSchema.safeParse({
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NODE_ENV: process.env.NODE_ENV,
  });

  if (!result.success) {
    console.error(
      "❌ Invalid environment variables:\n",
      result.error.flatten().fieldErrors,
    );
    throw new Error("Invalid environment configuration. Check .env.local.");
  }

  return result.data;
}

export const env = parseEnv();
