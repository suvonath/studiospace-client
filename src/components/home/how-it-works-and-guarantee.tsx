import Link from "next/link";
import {
  Search,
  Clock,
  CalendarCheck2,
  Film,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const workflowSteps = [
  {
    step: "01",
    title: "Discover Spaces",
    description:
      "Filter verified studios by category, hourly budget, capacity, and included production gear.",
    icon: Search,
  },
  {
    step: "02",
    title: "Select Shoot Hours",
    description:
      "Pick your production date and exact start/end hours with transparent hourly pricing.",
    icon: Clock,
  },
  {
    step: "03",
    title: "Book Instantly",
    description:
      "Submit your reservation with collision-free slot checks and manage everything from your dashboard.",
    icon: CalendarCheck2,
  },
  {
    step: "04",
    title: "Create & Produce",
    description:
      "Arrive on set, plug into studio power and lighting grids, and bring your creative vision to life.",
    icon: Film,
  },
];

const guarantees = [
  {
    title: "Liability Protection",
    description:
      "Every confirmed studio booking includes structured property and production liability coverage.",
    icon: ShieldCheck,
  },
  {
    title: "Verified Profiles",
    description:
      "Hosts and creators authenticate with verified accounts and transparent community reviews.",
    icon: BadgeCheck,
  },
  {
    title: "Equipment Safety",
    description:
      "Clear security deposit terms and itemized gear checklists protect both hosts and renters.",
    icon: Wrench,
  },
  {
    title: "24/7 Host Support",
    description:
      "Dedicated production specialists on standby to resolve access or scheduling issues fast.",
    icon: Headphones,
  },
];

export default function HowItWorksAndGuarantee() {
  return (
    <>
      {/* Extra Section 1: How Booking Works */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
            Streamlined Workflow
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How Booking Works
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            From location scouting to wrap—reserve professional creative spaces in four simple steps.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex h-full flex-col rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Icon size={20} />
                  </span>
                  <span className="font-heading text-2xl font-extrabold text-[#C87545]/40">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Extra Section 2: Host Guarantee & Creator Support */}
      <section className="border-t border-border bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
                Trust & Safety First
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Host Guarantee &amp; Creator Support
              </h2>
              <p className="mt-3 text-sm opacity-80 sm:text-base">
                Built-in safeguards so studio owners can share high-value spaces with confidence and creators can shoot worry-free.
              </p>
            </div>

            <Button
              size="lg"
              asChild
              className="self-start bg-[#C87545] text-white hover:bg-[#B66538] lg:self-auto"
            >
              <Link href="/studios">Start Exploring Spaces</Link>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guarantees.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex h-full flex-col rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="flex size-11 items-center justify-center rounded-lg bg-[#C87545] text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-80">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}