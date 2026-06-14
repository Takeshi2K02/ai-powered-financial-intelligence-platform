/**
 * Global error boundary for the Next.js App Router.
 * Catches runtime errors in the component tree and renders a fallback UI.
 */
"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    // Log error to monitoring service here (e.g. Sentry)
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-background p-8 font-sans antialiased">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <span className="text-3xl">⚠</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            Something went wrong
          </h1>
          <p className="text-sm text-muted-foreground">
            {error.message ?? "An unexpected error occurred."}
          </p>
          {error.digest && (
            <code className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
              Error ID: {error.digest}
            </code>
          )}
          <button
            onClick={reset}
            className="mt-2 rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
