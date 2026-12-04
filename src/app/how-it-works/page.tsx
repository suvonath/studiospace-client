import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  FileText,
  Handshake,
  KeyRound,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How It Works | StudioSpace",
  description:
    "Learn how StudioSpace connects creators with studios — list, discover, book and collaborate.",
};

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Discover the right space",
    body: "Browse hundreds of photo studios, film stages, podcast lounges and workshops. Filter by category, search by city, and compare hourly rates, amenities and reviews.",
  },
  {
    step: "02",
    icon: CalendarCheck,
    title: "Request your slot",
    body: "Pick a date and an hourly window, then send a booking request. Our system blocks double bookings in real time, so the slot you pick is the slot you get.",
  },
  {
    step: "03",
    icon: Handshake,
    title: "Host confirms",
    body: "The studio owner confirms your request. You'll see the status change to Confirmed in My Bookings, along with a downloadable PDF invoice.",
  },
  {
    step: "04",
    icon: Sparkles,
    title: "Create something great",
    body: "Show up, shoot, record or build. Afterwards leave a review so other creators know how the space really performs.",
  },
];

const GUARANTEES = [
  {
    icon: ShieldCheck,
    title: "No double bookings",
    body: "Every reservation is checked against live pending and confirmed bookings before it's accepted — overlapping slots are rejected instantly.",
  },
  {
    icon: KeyRound,
    title: "Private by default",
    body: "Authentication uses a signed token stored in an HTTPOnly cookie. Client JavaScript can never read your credentials.",
  },
  {
    icon: FileText,
    title: "Invoices on demand",
    body: "Download a clean PDF invoice for any booking, any time — handy for expense reports and client billing.",
  },
  {
    icon: Upload,
    title: "List in minutes",
    body: "Add photos, set your rate, describe the space and publish. Edit or take down a listing whenever you need.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10">
      {/* Hero */}
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
          How it works
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
          From search bar to shoot day in four steps
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          StudioSpace is a peer-to-peer marketplace for creative workspaces.
          Hosts publish the rooms they own, creators book them by the hour, and
          the platform handles the rest.
        </p>
      </div>

      {/* Steps */}
      <ol className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li
            key={step.step}
            className="relative flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <span className="font-heading text-sm font-bold tracking-widest text-[#C87545]">
              {step.step}
            </span>
            <span className="mt-4 flex size-11 items-center justify-center rounded-xl bg-[#C87545]/12 text-[#C87545]">
              <step.icon size={20} />
            </span>
            <h2 className="mt-4 font-heading text-base font-bold leading-snug">
              {step.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      {/* Guarantees */}
      <section aria-labelledby="guarantees-heading" className="mt-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
            Our guarantee
          </p>
          <h2
            id="guarantees-heading"
            className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Built so both sides can relax
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {GUARANTEES.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#C87545] text-white">
                <item.icon size={18} />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="mt-20 rounded-2xl border border-border bg-[#C87545] px-6 py-12 text-center text-white sm:px-10">
        <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to find your space?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
          Create a free account, save studios to your wishlist and start
          booking production-ready rooms by the hour.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="bg-white text-[#C87545] hover:bg-white/90"
          >
            <Link href="/studios">Browse studios</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/add-studio">List your studio</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
