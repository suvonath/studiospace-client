import type { Metadata } from "next";
import Link from "next/link";
import {
  Aperture,
  Eye,
  HeartHandshake,
  Lightbulb,
  Target,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | StudioSpace",
  description:
    "StudioSpace is a peer-to-peer marketplace built by creators, for creators — making great workspaces bookable by the hour.",
};

const VALUES = [
  {
    icon: Lightbulb,
    title: "Creatives first",
    body: "Every decision starts with the person on set. We obsess over booking friction so you can obsess over the shot.",
  },
  {
    icon: Target,
    title: "Radical clarity",
    body: "Transparent hourly rates, honest availability and no hidden fees. What you see on the listing is what you pay.",
  },
  {
    icon: HeartHandshake,
    title: "Fair for hosts",
    body: "Studio owners keep control of their calendar, their pricing and who they host — with tools that stay out of the way.",
  },
  {
    icon: Eye,
    title: "Trust by design",
    body: "Private authentication, verified reviews and a double-booking guard protect both sides of every reservation.",
  },
];

const STATS = [
  { value: "5", label: "Studio categories" },
  { value: "10+", label: "Listed spaces at launch" },
  { value: "24/7", label: "Booking availability" },
  { value: "0", label: "Tolerance for double bookings" },
];

export default function AboutUsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10">
      {/* Hero */}
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
          About us
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
          Great work deserves a great room
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          StudioSpace began with a simple frustration: finding a reliable studio
          meant scrolling through outdated listings, sending messages into the
          void and hoping the slot was still free. We built the marketplace we
          wanted to use — one where availability is real, pricing is upfront and
          booking takes less than a minute.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Today StudioSpace connects photographers, filmmakers, podcasters,
          musicians and workshop hosts with production-ready spaces in their
          city, booked by the hour.
        </p>
      </div>

      {/* Stats */}
      <dl className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card px-5 py-6 text-center"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block font-heading text-3xl font-bold text-[#C87545]">
                {stat.value}
              </span>
              <span className="mt-1.5 block text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      {/* Values */}
      <section aria-labelledby="values-heading" className="mt-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
            What we believe
          </p>
          <h2
            id="values-heading"
            className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl"
          >
            The principles behind the product
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#C87545]/12 text-[#C87545]">
                <value.icon size={19} />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold">
                  {value.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {value.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section
        aria-labelledby="mission-heading"
        className="mt-20 overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="grid grid-cols-1 gap-8 p-8 sm:p-10 lg:grid-cols-2">
          <div>
            <span className="flex size-11 items-center justify-center rounded-xl bg-[#C87545] text-white">
              <Aperture size={21} />
            </span>
            <h2
              id="mission-heading"
              className="mt-5 font-heading text-2xl font-bold tracking-tight"
            >
              Our mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              To make every creative workspace in the world bookable — so no
              idea ever stalls waiting for a room. We’re building a marketplace
              where owning a studio is a real income stream, and finding one is
              never the bottleneck.
            </p>
            <Button
              asChild
              className="mt-6 gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
            >
              <Link href="/studios">See what’s available</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-xl border border-border bg-background p-5">
              <Users size={18} className="text-[#C87545]" />
              <h3 className="mt-3 font-heading text-sm font-bold">
                Built for both sides
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Separate dashboards for renters and hosts, with bookings,
                listings and invoices kept in sync.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-5">
              <HeartHandshake size={18} className="text-[#C87545]" />
              <h3 className="mt-3 font-heading text-sm font-bold">
                A real community
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Verified reviews and honest ratings surface the spaces that
                actually deliver on shoot day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="mt-20 rounded-2xl border border-border bg-[#C87545] px-6 py-12 text-center text-white sm:px-10">
        <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          Join StudioSpace
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
          Whether you’re booking your first studio or listing your tenth, it
          starts with a free account.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild className="bg-white text-[#C87545] hover:bg-white/90">
            <Link href="/register">Create an account</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/how-it-works">See how it works</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
