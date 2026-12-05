"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Building2,
  Clock,
  MapPin,
  Pencil,
  Star,
  Trash2,
  Users,
  Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { BookingModal } from "@/components/bookings/booking-modal";
import { ReviewSection } from "@/components/reviews/review-section";
import { WishlistButton } from "@/components/studios/wishlist-button";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import type { Studio } from "@/types/studio";

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="mt-6 aspect-[16/9] w-full rounded-2xl" />
      <Skeleton className="mt-6 h-9 w-2/3" />
      <Skeleton className="mt-3 h-4 w-1/2" />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    </div>
  );
}

export default function StudioDetail({ id }: { id: string }) {
  const router = useRouter();
  const { user } = useAuth();

  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Promise chain so every state update lands in a callback rather than
  // running synchronously inside the mount effect.
  const load = useCallback(() => {
    return api<{ data: Studio }>(`/api/studios/${id}`)
      .then((res) => {
        setStudio(res.data ?? null);
        setNotFound(false);
      })
      .catch((error) => {
        const err = error as { status?: number };
        if (err.status === 404) {
          setNotFound(true);
        } else {
          toast.error(errorMessage(error, "Could not load this studio"));
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleDelete = async () => {
    if (!studio) return;
    setDeleting(true);
    try {
      await api(`/api/studios/${studio._id}`, {
        method: "DELETE",
      });
      toast.success("Studio listing deleted");
      setDeleteOpen(false);
      router.push("/studios");
      router.refresh();
    } catch (error) {
      toast.error(errorMessage(error, "Could not delete this listing"));
    } finally {
      setDeleting(false);
    }
  };

  const isOwner = Boolean(
    user &&
    studio &&
    ((user.id && studio.ownerId && user.id === studio.ownerId) ||
      (user.email &&
        studio.ownerEmail &&
        user.email.toLowerCase() === studio.ownerEmail.toLowerCase())),
  );

  if (loading) return <DetailSkeleton />;

  if (notFound || !studio) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center sm:px-8">
        <Building2 size={40} className="text-[#C87545]" />
        <h1 className="mt-5 font-heading text-2xl font-bold sm:text-3xl">
          This studio isn’t available
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The listing may have been removed by its host, or the link is no
          longer valid.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button variant="outline" asChild>
            <Link href="/studios">
              <ArrowLeft size={15} className="mr-1.5" />
              Browse studios
            </Link>
          </Button>
          <Button
            className="gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
            onClick={() => {
              setLoading(true);
              void load();
            }}
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
      <Link
        href="/studios"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-[#C87545]"
      >
        <ArrowLeft size={15} />
        Back to all studios
      </Link>

      {/* Hero */}
      <div className="relative mt-6 overflow-hidden rounded-2xl border border-border bg-muted">
        <img
          src={studio.imageUrl}
          alt={studio.title}
          className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
        <Badge className="absolute left-4 top-4 bg-[#C87545]/95 text-white backdrop-blur-sm">
          {studio.category}
        </Badge>
        <div className="absolute right-4 top-4">
          <WishlistButton studioId={studio._id} />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Main */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                {studio.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin size={15} />
                  {studio.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Star size={15} className="fill-[#C87545] text-[#C87545]" />
                  {Number(studio.rating ?? 0).toFixed(1)}
                  <span className="text-muted-foreground/70">
                    ({studio.reviewCount ?? 0})
                  </span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={15} />
                  Up to {studio.maxCapacity}
                </span>
              </div>
            </div>

            {isOwner && (
              <div className="flex gap-2">
                <Button variant="outline" asChild>
                  <Link href={`/studios/edit/${studio._id}`}>
                    <Pencil size={15} className="mr-1.5" />
                    Edit
                  </Link>
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => setDeleteOpen(true)}
                  aria-label="Delete this listing"
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            )}
          </div>

          <section aria-labelledby="overview-heading" className="mt-8">
            <h2
              id="overview-heading"
              className="font-heading text-lg font-bold tracking-tight"
            >
              About this space
            </h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
              {studio.overview}
            </p>
          </section>

          <section aria-labelledby="amenities-heading" className="mt-8">
            <h2
              id="amenities-heading"
              className="font-heading text-lg font-bold tracking-tight"
            >
              What’s included
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(studio.amenities ?? []).map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm"
                >
                  <span className="size-1.5 rounded-full bg-[#C87545]" />
                  {amenity}
                </li>
              ))}
            </ul>
          </section>

          {studio.gallery && studio.gallery.length > 0 && (
            <section aria-labelledby="gallery-heading" className="mt-8">
              <h2
                id="gallery-heading"
                className="font-heading text-lg font-bold tracking-tight"
              >
                Gallery
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {studio.gallery.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${studio.title} gallery photo`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
                  />
                ))}
              </div>
            </section>
          )}

          <ReviewSection studio={studio} />
        </div>

        {/* Booking card */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-end gap-1.5">
              <span className="font-heading text-3xl font-bold">
                ${studio.hourlyRate}
              </span>
              <span className="pb-1 text-sm text-muted-foreground">/ hour</span>
            </div>

            {studio.securityDeposit ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Wallet size={13} />${studio.securityDeposit} refundable deposit
              </p>
            ) : null}

            <div className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm">
              <p className="flex items-center gap-2 text-muted-foreground">
                <Clock size={15} />
                Minimum 1-hour booking
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Users size={15} />
                Seats up to {studio.maxCapacity}
              </p>
              <p className="flex items-center gap-2 text-muted-foreground">
                <Building2 size={15} />
                Hosted by {studio.ownerName}
              </p>
            </div>

            <Button
              className="mt-5 w-full gap-2 py-5 bg-[#C87545] text-white hover:bg-[#B66538]"
              onClick={() => setBookingOpen(true)}
              disabled={isOwner}
            >
              {isOwner ? "This is your listing" : "Book this studio"}
            </Button>

            {!user && !isOwner && (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                You’ll be asked to sign in first.
              </p>
            )}
          </div>
        </aside>
      </div>

      <BookingModal
        studio={studio}
        open={bookingOpen}
        onOpenChange={setBookingOpen}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete this listing?"
        description={`"${studio.title}" and all of its bookings and reviews will be permanently removed. This can't be undone.`}
        confirmLabel={deleting ? "Deleting…" : "Delete listing"}
        destructive
        pending={deleting}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
}