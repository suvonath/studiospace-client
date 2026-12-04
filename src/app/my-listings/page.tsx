"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Building2,
  MapPin,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import type { Studio } from "@/types/studio";

export default function MyListingsPage() {
  const { user } = useAuth();

  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Studio | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Promise chain so the mount effect never writes state synchronously.
  const load = useCallback(() => {
    return api<{ data: Studio[] }>("/api/studios/mine")
      .then((res) => setStudios(Array.isArray(res.data) ? res.data : []))
      .catch((error) =>
        toast.error(errorMessage(error, "Could not load your listings")),
      )
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api(`/api/studios/${deleteTarget._id}`, { method: "DELETE" });
      toast.success(`"${deleteTarget.title}" was deleted`);
      setDeleteTarget(null);
      setStudios((prev) => prev.filter((item) => item._id !== deleteTarget._id));
    } catch (error) {
      toast.error(errorMessage(error, "Could not delete the listing"));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:px-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
            Host dashboard
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            My Listings
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {user ? `Signed in as ${user.email}` : "Manage the studios you publish"}
          </p>
        </div>

        <Button asChild className="gap-2 bg-[#C87545] text-white hover:bg-[#B66538]">
          <Link href="/add-studio">
            <Plus size={16} />
            Add studio
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-border bg-muted/40"
            />
          ))}
        </div>
      ) : studios.length === 0 ? (
        <div className="mt-9 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-20 text-center">
          <Building2 size={36} className="text-[#C87545]" />
          <h2 className="mt-4 font-heading text-xl font-bold">
            You haven’t listed a studio yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Publish your first space and start receiving booking requests from
            creators in your city.
          </p>
          <Button asChild className="mt-6 gap-2 bg-[#C87545] text-white hover:bg-[#B66538]">
            <Link href="/add-studio">
              <Plus size={16} />
              List your first studio
            </Link>
          </Button>
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <article
              key={studio._id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Link
                href={`/studios/${studio._id}`}
                className="relative block aspect-[16/10] overflow-hidden bg-muted"
              >
                <img
                  src={studio.imageUrl}
                  alt={studio.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute left-3 top-3 bg-[#C87545]/95 text-white backdrop-blur-sm">
                  {studio.category}
                </Badge>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <Link
                  href={`/studios/${studio._id}`}
                  className="font-heading text-base font-bold leading-snug transition-colors hover:text-[#C87545]"
                >
                  {studio.title}
                </Link>

                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin size={13} />
                  {studio.location}
                </p>

                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star
                      size={13}
                      className="fill-[#C87545] text-[#C87545]"
                    />
                    {Number(studio.rating ?? 0).toFixed(1)} (
                    {studio.reviewCount ?? 0})
                  </span>
                  <span className="font-semibold text-foreground">
                    ${studio.hourlyRate}/hr
                  </span>
                </div>

                <div className="mt-4 flex gap-2 border-t border-border pt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    asChild
                  >
                    <Link href={`/studios/edit/${studio._id}`}>
                      <Pencil size={14} className="mr-1.5" />
                      Edit
                    </Link>
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    aria-label={`Delete ${studio.title}`}
                    onClick={() => setDeleteTarget(studio)}
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(next) => {
          if (!next) setDeleteTarget(null);
        }}
        title="Delete this listing?"
        description={
          deleteTarget
            ? `"${deleteTarget.title}" along with its bookings and reviews will be permanently removed. This can't be undone.`
            : ""
        }
        confirmLabel={deleting ? "Deleting…" : "Delete listing"}
        destructive
        pending={deleting}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}
