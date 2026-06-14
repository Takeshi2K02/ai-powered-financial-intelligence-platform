import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Standalone output bundles the server and its dependencies into
   * .next/standalone so the Docker runner stage can copy only that
   * directory and serve it with `node server.js` — no node_modules needed.
   *
   * REQUIRED: the Dockerfile COPY --from=builder .next/standalone depends
   * on this flag. Without it, .next/standalone is never produced and the
   * container crashes at startup.
   */
  output: "standalone",

  /**
   * Enable React Strict Mode for highlighting potential problems
   * in an application during development.
   */
  reactStrictMode: true,

  /**
   * Image optimization domains.
   * Add external image hostnames here when needed.
   */
  images: {
    remotePatterns: [],
  },

  /**
   * Environment variables exposed to the browser.
   * Prefer NEXT_PUBLIC_ prefix for client-side variables.
   * Server-only secrets should remain in process.env directly.
   */
  env: {},

  /**
   * Experimental features — enable as needed.
   */
  experimental: {
    // typedRoutes: true,  // Enable for type-safe Link hrefs
  },
};

export default nextConfig;
