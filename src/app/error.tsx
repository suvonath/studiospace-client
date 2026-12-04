"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Global error boundary.
 *
 * `retry` is Next 16's replacement for `reset()` — calling it re-renders the
 * failed segment instead of reloading the whole document.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    // Surface the failure in the console for debugging; user feedback is the
    // UI below (never a default alert()).
    console.error("StudioSpace route error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center sm:px-8">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
        <AlertTriangle size={30} />
      </span>

      <h1 className="mt-6 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        We couldn’t load this page. Your data is safe — try again and it should
        pick up where it left off.
      </p>

      {error.digest && (
        <p className="mt-3 rounded-lg border border-border bg-muted/50 px-3 py-1.5 font-mono text-xs text-muted-foreground">
          Reference: {error.digest}
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          type="button"
          onClick={retry}
          className="gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
        >
          <RotateCcw size={15} />
          Try again
        </Button>
        <Button
          asChild
          variant="outline"
        >
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}
