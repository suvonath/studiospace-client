"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CalendarDays,
  CalendarX2,
  MapPin,
  Plus,
  Star,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { InvoiceButton } from "@/components/bookings/invoice-button";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import type { Booking, BookingStatus } from "@/types/booking";

type DisplayBookingStatus = BookingStatus | "Completed";

const STATUS_STYLES: Record<DisplayBookingStatus, string> = {
  Pending:
    "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-400",
  Confirmed:
    "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400",
  Completed:
    "border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-400",
  Cancelled:
    "border-border bg-muted text-muted-foreground dark:bg-muted/30",
};

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function isPast(booking: Booking): boolean {
  const end = new Date(
    `${booking.date}T${booking.endTime === "24:00" ? "23:59" : booking.endTime}:00`,
  );
  if (Number.isNaN(end.getTime())) return false;
  return end.getTime() < Date.now();
}

function getDisplayStatus(booking: Booking): DisplayBookingStatus {
  if (booking.status === "Cancelled") return "Cancelled";
  if ((booking.status as string) === "Completed") return "Completed";
  if (isPast(booking)) return "Completed";
  return booking.status;
}

export default function MyBookingsPage() {
  const { user } = useAuth();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(() => {
    return api<{ data: Booking[] }>("/api/bookings/mine")
      .then((res) => setBookings(Array.isArray(res.data) ? res.data : []))
      .catch((error) =>
        toast.error(errorMessage(error, "Could not load your bookings")),
      )
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await api(`/api/bookings/${cancelTarget._id}`, {
        method: "PATCH",
        body: { status: "Cancelled" },
      });
      toast.success("Booking cancelled");
      setBookings((prev) =>
        prev.map((item) =>
          item._id === cancelTarget._id
            ? { ...item, status: "Cancelled" }
            : item,
        ),
      );
      setCancelTarget(null);
    } catch (error) {
      toast.error(errorMessage(error, "Could not cancel this booking"));
    } finally {
      setCancelling(false);
    }
  };

  const upcoming = bookings.filter(
    (booking) => booking.status !== "Cancelled" && !isPast(booking),
  );
  const past = bookings.filter(
    (booking) => booking.status === "Cancelled" || isPast(booking),
  );

  const renderCard = (booking: Booking) => {
    const displayStatus = getDisplayStatus(booking);
    const canCancel = booking.status === "Pending" && !isPast(booking);

    return (
      <article
        key={booking._id}
        className="overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="flex flex-col gap-5 p-5 sm:flex-row">
          <Link
            href={`/studios/${booking.studioId}`}
            className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:aspect-[4/3] sm:w-44"
          >
            <img
              src={booking.studioImage}
              alt={booking.studioTitle}
              className="h-full w-full object-cover"
            />
          </Link>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  href={`/studios/${booking.studioId}`}
                  className="font-heading text-base font-bold leading-snug transition-colors hover:text-[#C87545]"
                >
                  {booking.studioTitle}
                </Link>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin size={13} />
                  {booking.studioLocation}
                </p>
              </div>

              <Badge
                variant="outline"
                className={`shrink-0 ${STATUS_STYLES[displayStatus]}`}
              >
                {displayStatus}
              </Badge>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-4">
              <div>
                <dt className="text-xs text-muted-foreground">Date</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 font-medium">
                  <CalendarDays size={13} className="text-[#C87545]" />
                  {formatDate(booking.date)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Time</dt>
                <dd className="mt-0.5 font-medium">
                  {booking.startTime} – {booking.endTime}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Duration</dt>
                <dd className="mt-0.5 font-medium">
                  {(() => {
                    const toMinutes = (value: string) => {
                      const [h, m] = value.split(":").map(Number);
                      return h * 60 + m;
                    };
                    const hours =
                      (toMinutes(booking.endTime) -
                        toMinutes(booking.startTime)) /
                      60;
                    return `${hours} ${hours === 1 ? "hour" : "hours"}`;
                  })()}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Total</dt>
                <dd className="mt-0.5 font-semibold">
                  ${booking.totalAmount.toLocaleString("en-US")}
                </dd>
              </div>
            </dl>

            {booking.note && (
              <p className="mt-3 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Note:</span>{" "}
                {booking.note}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
              <InvoiceButton booking={booking} />
              {canCancel && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-destructive hover:bg-destructive/10"
                  onClick={() => setCancelTarget(booking)}
                >
                  <CalendarX2 size={14} />
                  Cancel booking
                </Button>
              )}
              {canCancel && (
                <span className="text-xs text-muted-foreground">
                  Waiting for the host to confirm
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:px-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
            Reservations
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {user
              ? `Reservations made by ${user.email}`
              : "Every studio you've reserved"}
          </p>
        </div>

        <Button asChild variant="outline" className="gap-2">
          <Link href="/studios">
            <Plus size={15} />
            Book another studio
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="mt-9 space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-48 animate-pulse rounded-2xl border border-border bg-muted/40"
            />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-9 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-20 text-center">
          <Star size={36} className="text-[#C87545]" />
          <h2 className="mt-4 font-heading text-xl font-bold">
            No bookings yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            When you reserve a studio it will show up here, along with its
            status, invoice and cancellation options.
          </p>
          <Button
            asChild
            className="mt-6 gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
          >
            <Link href="/studios">Explore studios</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-9 space-y-10">
          {upcoming.length > 0 && (
            <section aria-labelledby="upcoming-heading">
              <h2
                id="upcoming-heading"
                className="font-heading text-lg font-bold tracking-tight"
              >
                Upcoming
              </h2>
              <div className="mt-4 space-y-4">{upcoming.map(renderCard)}</div>
            </section>
          )}

          {past.length > 0 && (
            <section aria-labelledby="past-heading">
              <h2
                id="past-heading"
                className="font-heading text-lg font-bold tracking-tight"
              >
                Past & cancelled
              </h2>
              <div className="mt-4 space-y-4 opacity-85">
                {past.map(renderCard)}
              </div>
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onOpenChange={(next) => {
          if (!next) setCancelTarget(null);
        }}
        title="Cancel this booking?"
        description={
          cancelTarget
            ? `${cancelTarget.studioTitle} on ${formatDate(cancelTarget.date)} (${cancelTarget.startTime} – ${cancelTarget.endTime}) will be released. This can't be undone.`
            : ""
        }
        confirmLabel={cancelling ? "Cancelling…" : "Cancel booking"}
        cancelLabel="Keep booking"
        destructive
        pending={cancelling}
        onConfirm={() => void handleCancel()}
      />
    </div>
  );
}