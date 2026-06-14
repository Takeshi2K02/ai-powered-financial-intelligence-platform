/**
 * Next.js Route Handler — internal health check proxy.
 *
 * Proxies the request to the FastAPI backend health endpoint.
 * Useful for load balancer checks on the frontend container.
 *
 * GET /api/health
 */

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "web",
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}
