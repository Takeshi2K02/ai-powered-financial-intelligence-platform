import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "AI Financial Intelligence Dashboard",
};

/**
 * Dashboard feature page — placeholder.
 * This will host the main analytics overview, AI insights, and KPI cards.
 */
export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Dashboard
      </h1>
      <p className="mt-2 text-muted-foreground">
        Financial intelligence overview — coming soon.
      </p>
    </div>
  );
}
