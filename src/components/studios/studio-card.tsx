"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, MapPin, Star, Users } from "lucide-react";
import { toast } from "sonner";

import { Studio } from "@/types/studio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";

interface StudioCardProps {
  studio: Studio;
  isSaved?: boolean;
  onWishlistChange?: (studioId: string, saved: boolean) => void;
}

export function StudioCard({
  studio,
  isSaved = false,
  onWishlistChange,
}: StudioCardProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [saved, setSaved] = useState(isSaved);
  const [toggling, setToggling] = useState(false);

  const resolveStudioId = (): string => {
    const raw = studio._id || (studio as { id?: unknown }).id || "";
    return String(raw).trim();
  };

  const studioId = resolveStudioId();

  useEffect(() => {
    setSaved(isSaved);
  }, [isSaved]);

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.error("Please sign in to save studios to your wishlist.");
      router.push("/login");
      return;
    }

    if (!studioId) {
      toast.error("Studio ID is missing for this workspace.");
      return;
    }

    if (toggling) return;
    setToggling(true);

    try {
      const res = await api<{
        success: boolean;
        saved: boolean;
        message?: string;
      }>("/api/wishlist/toggle", {
        method: "POST",
        body: { studioId },
      });
      const nextSaved = Boolean(res.saved);
      setSaved(nextSaved);
      onWishlistChange?.(studioId, nextSaved);
      toast.success(
        res.message ||
          (nextSaved ? "Saved to wishlist" : "Removed from wishlist"),
      );
    } catch (error) {
      toast.error(errorMessage(error, "Could not update wishlist"));
    } finally {
      setToggling(false);
    }
  };

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={studio.imageUrl}
          alt={studio.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-primary/90 text-primary-foreground backdrop-blur-sm">
          {studio.category}
        </Badge>

        <div className="absolute right-3 top-3 flex items-center gap-1.5">
          <div className="flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
            <Star size={13} className="fill-[#C87545] text-[#C87545]" />
            <span>{studio.rating ? studio.rating.toFixed(1) : "5.0"}</span>
          </div>

          <button
            type="button"
            disabled={toggling}
            onClick={(e) => void handleToggleWishlist(e)}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            aria-pressed={saved}
            className="flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground backdrop-blur-sm transition-colors hover:text-[#C87545]"
          >
            <Heart
              size={15}
              className={
                saved ? "fill-[#C87545] text-[#C87545]" : "text-current"
              }
            />
          </button>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="line-clamp-1 font-heading text-lg font-bold tracking-tight text-foreground">
            {studio.title}
          </h3>
          <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={15} className="shrink-0 text-[#C87545]" />
            <span className="line-clamp-1">{studio.location}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm">
          <div>
            <span className="font-heading text-lg font-bold text-foreground">
              ${studio.hourlyRate}
            </span>
            <span className="text-muted-foreground"> / hr</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users size={14} />
            <span>Up to {studio.maxCapacity || 8}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button
          asChild
          className="w-full bg-primary text-primary-foreground hover:bg-[#C87545] hover:text-white"
        >
          <Link href={`/studios/${studioId || studio._id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export function StudioCardSkeleton() {
  return (
    <Card className="flex h-full flex-col overflow-hidden border-border bg-card">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <CardContent className="flex-1 space-y-3 p-5">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex justify-between pt-4">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0">
        <Skeleton className="h-10 w-full rounded-md" />
      </CardFooter>
    </Card>
  );
}
