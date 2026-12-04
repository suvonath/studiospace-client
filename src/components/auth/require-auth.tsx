"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/providers/auth-provider";
import { Skeleton } from "@/components/ui/skeleton";

function PageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-md px-5 py-16 sm:px-8">
      <Skeleton className="h-9 w-40" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-3/4" />

      <div className="mt-10 space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

/**
 * Guards private routes.
 *
 * Waits for the initial session check to settle before deciding anything, so
 * reloading a private page while signed in renders the page instead of
 * bouncing to /login.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading || user) return;
    router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [loading, user, router, pathname]);

  // Still checking (or about to redirect) — show loading UI, never a redirect
  // on the first paint.
  if (loading || !user) {
    return <PageSkeleton />;
  }

  return <>{children}</>;
}
