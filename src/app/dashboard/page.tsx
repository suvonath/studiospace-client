"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight,
  CalendarCheck,
  Heart,
  LayoutDashboard,
  Plus,
  Star,
  Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { api, errorMessage } from "@/lib/api";
import { useAuth } from "@/providers/auth-provider";
import type { Booking, BookingStatus } from "@/types/booking";
import type { Studio } from "@/types/studio";

const DEFAULT_STATUS_STYLE =
  "border-border bg-muted text-muted-foreground dark:bg-muted/30";

const STATUS_STYLES: Record<BookingStatus, string> = {
  Pending:
    "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-400",
  Confirmed:
    "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400",
  Cancelled: DEFAULT_STATUS_STYLE,
};

function initials(name?: string | null, email?: string | null): string {
  const source = (name ?? "").trim() || (email ?? "").trim();
  if (!source) return "?";
  return (
    source
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  );
}

/** Kept at module scope so the clock is read once per call, not in render. */
function isUpcoming(booking: Booking): boolean {
  if (!booking || booking.status === "Cancelled" || !booking.date) return false;
  const end =
    booking.endTime === "24:00" || !booking.endTime
      ? "23:59"
      : booking.endTime;
  const ts = new Date(`${booking.date}T${end}:00`).getTime();
  return Number.isFinite(ts) && ts >= Date.now();
}

function DashboardContent() {
  const { user } = useAuth();

  const [listings, setListings] = useState<Studio[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    return Promise.allSettled([
      api<{ data?: Studio[] }>("/api/studios/mine"),
      api<{ data?: Booking[] }>("/api/bookings/mine"),
      api<{ studioIds?: string[] }>("/api/wishlist"),
    ])
      .then(([listingsRes, bookingsRes, wishlistRes]) => {
        if (listingsRes.status === "fulfilled") {
          setListings(
            Array.isArray(listingsRes.value?.data)
              ? listingsRes.value.data
              : [],
          );
        }
        if (bookingsRes.status === "fulfilled") {
          setBookings(
            Array.isArray(bookingsRes.value?.data)
              ? bookingsRes.value.data
              : [],
          );
        } else {
          toast.error(
            errorMessage(bookingsRes.reason, "Could not load your bookings"),
          );
        }
        if (wishlistRes.status === "fulfilled") {
          setWishlistIds(
            Array.isArray(wishlistRes.value?.studioIds)
              ? wishlistRes.value.studioIds
              : [],
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const upcoming = bookings.filter(isUpcoming);
  const pending = bookings.filter((booking) => booking?.status === "Pending");
  const confirmed = bookings.filter(
    (booking) => booking?.status === "Confirmed",
  );
  const spent = confirmed.reduce(
    (sum, booking) => sum + (Number(booking?.totalAmount) || 0),
    0,
  );
  const estimatedEarnings = listings.length
    ? listings.reduce(
        (sum, listing) => sum + (Number(listing?.hourlyRate) || 0) * 8,
        0,
      )
    : 0;

  const stats = [
    {
      label: "Active listings",
      value: listings.length,
      icon: LayoutDashboard,
      href: "/my-listings",
    },
    {
      label: "Upcoming bookings",
      value: upcoming.length,
      icon: CalendarCheck,
      href: "/my-bookings",
    },
    {
      label: "Saved studios",
      value: wishlistIds.length,
      icon: Heart,
      href: "/studios",
    },
    {
      label: "Confirmed spend",
      value: `$${spent.toLocaleString("en-US")}`,
      icon: Wallet,
      href: "/my-bookings",
    },
  ];

  const quickLinks = [
    { label: "List a new studio", href: "/add-studio", icon: Plus },
    { label: "Manage my listings", href: "/my-listings", icon: LayoutDashboard },
    { label: "View my bookings", href: "/my-bookings", icon: CalendarCheck },
    { label: "Explore the marketplace", href: "/studios", icon: ArrowRight },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:px-10">
      {/* Greeting */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="flex size-14 items-center justify-center rounded-full bg-[#C87545] font-heading text-lg font-bold text-white">
            {user ? initials(user.name, user.email) : "?"}
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
              Dashboard
            </p>
            <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {user
                ? `Hey, ${(user.name || user.email || "Creator").split(" ")[0]}`
                : "Welcome"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {user?.email ?? ""}
            </p>
          </div>
        </div>

        <Button
          asChild
          className="gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
        >
          <Link href="/add-studio">
            <Plus size={16} />
            Add studio
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-32 rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
          {/* Stats */}
          <dl className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Link
                key={stat.label}
                href={stat.href}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-[#C87545]"
              >
                <dt className="flex items-center justify-between text-xs text-muted-foreground">
                  {stat.label}
                  <stat.icon
                    size={15}
                    className="text-[#C87545] transition-transform group-hover:scale-110"
                  />
                </dt>
                <dd className="mt-3 font-heading text-3xl font-bold">
                  {stat.value}
                </dd>
              </Link>
            ))}
          </dl>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Recent bookings */}
            <section
              aria-labelledby="recent-bookings"
              className="lg:col-span-2"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="recent-bookings"
                  className="font-heading text-lg font-bold tracking-tight"
                >
                  Recent bookings
                </h2>
                <Link
                  href="/my-bookings"
                  className="text-sm font-medium text-[#C87545] hover:underline"
                >
                  View all
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {bookings.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
                    <CalendarCheck
                      size={30}
                      className="mx-auto text-[#C87545]"
                    />
                    <p className="mt-3 font-heading text-base font-bold">
                      No bookings yet
                    </p>
                    <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
                      When you reserve a studio it will appear here with its
                      live status.
                    </p>
                    <Button asChild variant="outline" className="mt-5">
                      <Link href="/studios">Browse studios</Link>
                    </Button>
                  </div>
                ) : (
                  bookings.slice(0, 5).map((booking) => {
                    const statusStyle =
                      STATUS_STYLES[booking.status] ?? DEFAULT_STATUS_STYLE;
                    const amount = Number(booking.totalAmount) || 0;

                    return (
                      <article
                        key={booking._id}
                        className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
                      >
                        <img
                          src={booking.studioImage}
                          alt={booking.studioTitle}
                          className="size-14 shrink-0 rounded-lg border border-border object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/studios/${booking.studioId}`}
                            className="block truncate text-sm font-semibold transition-colors hover:text-[#C87545]"
                          >
                            {booking.studioTitle}
                          </Link>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {booking.date} · {booking.startTime}–
                            {booking.endTime}
                          </p>
                        </div>
                        <div className="hidden text-right sm:block">
                          <p className="text-sm font-semibold">
                            ${amount.toLocaleString("en-US")}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className={`shrink-0 ${statusStyle}`}
                        >
                          {booking.status || "Pending"}
                        </Badge>
                      </article>
                    );
                  })
                )}
              </div>

              {/* Listings summary */}
              <div className="mt-9 flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold tracking-tight">
                  Your listings
                </h2>
                <Link
                  href="/my-listings"
                  className="text-sm font-medium text-[#C87545] hover:underline"
                >
                  Manage
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {listings.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center">
                    <p className="font-heading text-base font-bold">
                      You haven’t listed a studio
                    </p>
                    <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
                      Publish a space to start earning from bookings.
                    </p>
                    <Button
                      asChild
                      className="mt-5 gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
                    >
                      <Link href="/add-studio">
                        <Plus size={15} />
                        List a studio
                      </Link>
                    </Button>
                  </div>
                ) : (
                  listings.slice(0, 4).map((listing) => (
                    <article
                      key={listing._id}
                      className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
                    >
                      <img
                        src={listing.imageUrl}
                        alt={listing.title}
                        className="size-14 shrink-0 rounded-lg border border-border object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/studios/${listing._id}`}
                          className="block truncate text-sm font-semibold transition-colors hover:text-[#C87545]"
                        >
                          {listing.title}
                        </Link>
                        <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star
                              size={12}
                              className="fill-[#C87545] text-[#C87545]"
                            />
                            {Number(listing.rating ?? 0).toFixed(1)}
                          </span>
                          <span>·</span>
                          <span>${Number(listing.hourlyRate) || 0}/hr</span>
                        </p>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/studios/edit/${listing._id}`}>Edit</Link>
                      </Button>
                    </article>
                  ))
                )}
              </div>
            </section>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="font-heading text-base font-bold">
                  Quick actions
                </h2>
                <ul className="mt-4 space-y-2">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center justify-between rounded-lg border border-border px-4 py-3 text-sm font-medium transition-colors hover:border-[#C87545] hover:text-[#C87545]"
                      >
                        <span className="flex items-center gap-2.5">
                          <link.icon size={15} />
                          {link.label}
                        </span>
                        <ArrowRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-[#C87545] p-6 text-white">
                <Wallet size={20} />
                <p className="mt-4 font-heading text-sm font-bold uppercase tracking-wider text-white/80">
                  Est. monthly earning
                </p>
                <p className="mt-1.5 font-heading text-3xl font-bold">
                  ${estimatedEarnings.toLocaleString("en-US")}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  Rough estimate based on your listings’ hourly rate and a
                  healthy 8 hours of bookings per studio per week.
                </p>
                <Button
                  asChild
                  className="mt-5 w-full bg-white text-[#C87545] hover:bg-white/90"
                >
                  <Link href="/my-listings">Open host dashboard</Link>
                </Button>
              </div>

              {pending.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-6">
                  <h2 className="font-heading text-base font-bold">
                    Needs attention
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {pending.length} booking{" "}
                    {pending.length === 1 ? "is" : "are"} still awaiting
                    confirmation.
                  </p>
                  <Button asChild variant="outline" className="mt-4 w-full">
                    <Link href="/my-bookings">Review bookings</Link>
                  </Button>
                </div>
              )}
            </aside>
          </div>
        </>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return <DashboardContent />;
}