"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Heart, Loader2 } from "lucide-react";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import { cn } from "cn";

/**
 * Optional feature — wishlist heart. Toggles a studio in/out of the signed-in
 * user's wishlist.
 *
 * "Signed out" and "not loaded yet" are derived rather than stored, so the
 * mount effect never has to write state synchronously.
 */
export function WishlistButton({
  studioId,
  className,
}: {
  studioId: string;
  className?: string;
}) {
  const { user } = useAuth();
  const router = useRouter();

  const [savedIds, setSavedIds] = useState<string[]>([]);
  /** Id of the user whose wishlist we've loaded, or null while loading. */
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const userId = user?.id ?? null;
  const active = userId !== null && savedIds.includes(studioId);
  const hydrated = userId === null || loadedFor === userId;

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    api<{ studioIds?: string[] }>("/api/wishlist")
      .then((res) => {
        if (!cancelled) setSavedIds(res.studioIds ?? []);
      })
      .catch(() => {
        // Wishlist state is non-critical — never block the page on it.
      })
      .finally(() => {
        if (!cancelled) setLoadedFor(userId);
      });

    return () => {
      cancelled = true;
    };
  }, [userId, studioId]);

  const toggle = async () => {
    if (!user) {
      const next =
        typeof window !== "undefined"
          ? window.location.pathname + window.location.search
          : "/studios";
      toast.info("Sign in to save studios to your wishlist");
      router.push(`/login?next=${encodeURIComponent(next)}`);
      return;
    }

    setPending(true);
    try {
      const res = await api<{ active: boolean; message: string }>(
        `/api/wishlist/${studioId}`,
        { method: "POST" },
      );
      setSavedIds((prev) =>
        res.active
          ? prev.includes(studioId)
            ? prev
            : [...prev, studioId]
          : prev.filter((id) => id !== studioId),
      );
      toast.success(res.message);
    } catch (error) {
      toast.error(errorMessage(error, "Could not update your wishlist"));
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void toggle()}
      disabled={pending || !hydrated}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      title={active ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "flex size-10 items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur-sm transition-all hover:border-[#C87545] disabled:opacity-60",
        active && "border-[#C87545] text-[#C87545]",
        className,
      )}
    >
      {pending ? (
        <Loader2 size={17} className="animate-spin" />
      ) : (
        <Heart size={17} fill={active ? "currentColor" : "none"} />
      )}
    </button>
  );
}
