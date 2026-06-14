import type { Metadata } from "next";
import { APP_CONFIG } from "@/config/app";

export const metadata: Metadata = {
  title: `Welcome | ${APP_CONFIG.shortName}`,
  description: APP_CONFIG.description,
};

/**
 * Home page — currently a placeholder.
 *
 * This page will be replaced with the application landing/dashboard
 * once authentication and feature modules are implemented.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      {/* ── Hero Section ────────────────────────────────────────────────── */}
      <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Scaffold Ready
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold tracking-tight text-foreground">
          <span className="text-gradient">AI Financial</span>
          <br />
          Intelligence Platform
        </h1>

        {/* Description */}
        <p className="text-lg text-muted-foreground">
          Enterprise-grade AI platform for RAG-powered financial analytics,
          agentic workflows, and document intelligence.
        </p>

        {/* Tech stack badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            "Next.js 15",
            "FastAPI",
            "Supabase",
            "Pinecone",
            "Gemini AI",
            "Azure",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Status grid */}
        <div className="mt-4 grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: "Frontend", status: "Ready", ok: true },
            { label: "Backend API", status: "Ready", ok: true },
            { label: "Auth", status: "Pending", ok: false },
            { label: "RAG Engine", status: "Pending", ok: false },
            { label: "Agents", status: "Pending", ok: false },
            { label: "Analytics", status: "Pending", ok: false },
          ].map((item) => (
            <div
              key={item.label}
              className="glass rounded-lg p-3 text-left"
            >
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p
                className={`mt-1 text-sm font-semibold ${
                  item.ok ? "text-emerald-400" : "text-amber-400"
                }`}
              >
                {item.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
