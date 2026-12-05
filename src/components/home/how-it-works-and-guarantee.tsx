import Link from "next/link";
import {
  Search,
  Clock,
  CalendarCheck,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Headphones,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const bookingSteps = [
  {
    step: "01",
    title: "Discover Spaces",
    description:
      "Browse verified photo studios, sound stages, podcast rooms, music suites, and art workshops filtered by location and amenities.",
    icon: Search,
  },
  {
    step: "02",
    title: "Select Shoot Hours",
    description:
      "Pick your shoot date, start and end hours, and review transparent hourly rates plus security deposit terms upfront.",
    icon: Clock,
  },
  {
    step: "03",
    title: "Book Instantly",
    description:
      "Reserve your slot in seconds with real-time schedule checks and track your booking status right from My Bookings.",
    icon: CalendarCheck,
  },
  {
    step: "04",
    title: "Create & Produce",
    description:
      "Arrive on set with gear ready, produce your shoot or session smoothly, and share feedback with the community.",
    icon: Sparkles,
  },
];

const guarantees = [
  {
    number: "01",
    title: "Liability Protection",
    description:
      "Every confirmed studio booking includes structured property and production liability coverage.",
    icon: ShieldCheck,
    features: ["Protected studio reservations", "Clear booking policies"],
  },
  {
    number: "02",
    title: "Verified Profiles",
    description:
      "Hosts and creators authenticate with verified accounts and transparent community reviews.",
    icon: BadgeCheck,
    features: ["Authenticated user accounts", "Transparent community reviews"],
  },
  {
    number: "03",
    title: "Equipment Safety",
    description:
      "Clear security deposit terms and itemized gear checklists protect both hosts and renters.",
    icon: Wrench,
    features: ["Equipment checklists", "Clear deposit policies"],
  },
  {
    number: "04",
    title: "24/7 Host Support",
    description:
      "Dedicated production specialists are ready to help resolve access or scheduling issues.",
    icon: Headphones,
    features: ["Booking assistance", "Host and creator support"],
  },
];

export default function HowItWorksAndGuarantee() {
  return (
    <>
      {/* Section 1: How Booking Works */}
      <section
        id="how-it-works"
        className="border-t border-border bg-background py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C87545]">
                Simple Workflow
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How Booking Works
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                1. Discover Spaces → 2. Select Shoot Hours → 3. Book Instantly →
                4. Create &amp; Produce
              </p>
            </div>

            <Button asChild variant="outline" className="w-fit shrink-0">
              <Link href="/how-it-works">
                Learn more
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  className="relative flex h-full flex-col border-border bg-card py-0 shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-[#C87545]"
                >
                  <CardContent className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-[#C87545]/10 text-[#C87545]">
                        <Icon size={21} />
                      </div>
                      <span className="font-heading text-xl font-bold text-muted-foreground/40">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-lg font-bold text-foreground">
                      {item.step.replace(/^0/, "")}. {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>

                    {idx < bookingSteps.length - 1 && (
                      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#C87545] lg:hidden">
                        <span>Next step</span>
                        <ArrowRight size={13} />
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Host Guarantee & Creator Support */}
      <section className="relative overflow-hidden border-t border-[#E8E3DA] bg-[#1C1C1C] py-20 sm:py-24">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-40 -top-40 size-96 rounded-full bg-[#C87545]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#C87545]" />

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D18B65]">
                  Trust &amp; Safety First
                </p>
              </div>

              <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Host Guarantee &amp;{" "}
                <span className="text-[#C87545]">Creator Support</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                Built-in safeguards so studio owners can share high-value spaces
                with confidence and creators can produce their best work without
                unnecessary worries.
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="w-fit shrink-0 bg-[#C87545] text-white hover:bg-[#B66538]"
            >
              <Link href="/studios">
                Start Exploring Spaces
                <ArrowUpRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          {/* Guarantee Cards */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guarantees.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.number}
                  className="group relative overflow-hidden border border-white/10 bg-white/[0.04] py-0 shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-[#C87545]/50 hover:bg-white/[0.07]"
                >
                  <CardContent className="relative flex h-full flex-col p-6 sm:p-7">
                    {/* Icon and Number */}
                    <div className="flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-xl bg-[#C87545] text-white transition-transform duration-300 group-hover:scale-110">
                        <Icon size={23} strokeWidth={1.8} />
                      </div>

                      <span className="font-heading text-2xl font-bold text-white/20">
                        {item.number}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-7 text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 min-h-[84px] text-sm leading-6 text-white/55">
                      {item.description}
                    </p>

                    {/* Divider */}
                    <div className="my-5 h-px w-full bg-white/10" />

                    {/* Features */}
                    <div className="mt-auto space-y-3">
                      {item.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2.5">
                          <CheckCircle2 className="size-4 shrink-0 text-[#C87545]" />

                          <span className="text-xs text-white/70">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom Trust Message */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <ShieldCheck className="size-6 shrink-0 text-[#C87545]" />

              <p className="text-sm text-white/75">
                <span className="font-semibold text-white">
                  Your creativity comes first.
                </span>{" "}
                We help make every production experience better.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}