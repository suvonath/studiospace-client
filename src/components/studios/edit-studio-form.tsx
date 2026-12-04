"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import StudioForm from "@/components/studios/studio-form";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import type { Studio } from "@/types/studio";

export default function EditStudioForm({ id }: { id: string }) {
  const { user } = useAuth();

  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  // Promise chain so the mount effect never writes state synchronously.
  const load = useCallback(() => {
    return api<{ data: Studio }>(`/api/studios/${id}`)
      .then((res) => setStudio(res.data ?? null))
      .catch((error) => setMessage(errorMessage(error, "Could not load this listing")))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-4 w-96 max-w-full" />
        <Skeleton className="h-[520px] w-full rounded-2xl" />
      </div>
    );
  }

  if (message || !studio) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
        <p className="font-heading text-lg font-bold">
          {message ?? "Listing not found"}
        </p>
        <Button variant="outline" className="mt-5" asChild>
          <Link href="/my-listings">
            <ArrowLeft size={15} className="mr-1.5" />
            Back to my listings
          </Link>
        </Button>
      </div>
    );
  }

  const isOwner =
    Boolean(user) &&
    (user!.id === studio.ownerId ||
      user!.email.toLowerCase() === studio.ownerEmail.toLowerCase());

  if (!isOwner) {
    return (
      <div className="rounded-2xl border border-border bg-card px-6 py-14 text-center">
        <ShieldAlert size={34} className="mx-auto text-[#C87545]" />
        <p className="mt-4 font-heading text-lg font-bold">
          You don’t own this listing
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Only the host who published this studio can edit it. If you believe
          this is a mistake, check which account you’re signed in with.
        </p>
        <Button variant="outline" className="mt-6" asChild>
          <Link href="/my-listings">Go to my listings</Link>
        </Button>
      </div>
    );
  }

  return <StudioForm studio={studio} />;
}
