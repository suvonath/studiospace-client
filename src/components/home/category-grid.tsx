import Link from "next/link";
import { Camera, Clapperboard, Mic, Music, Palette, ArrowRight } from "lucide-react";
import { STUDIO_CATEGORIES, type StudioCategory } from "@/types/studio";

const CATEGORY_META: Record<
  StudioCategory,
  { description: string; icon: typeof Camera }
> = {
  "Photo Studios": {
    description: "Cyclorama walls, natural north-light lofts, and strobe-ready sets.",
    icon: Camera,
  },
  "Sound Stages": {
    description: "Pre-lit grids, green screens, and blackout commercial film stages.",
    icon: Clapperboard,
  },
  "Podcast Rooms": {
    description: "Multi-mic broadcast desks, acoustic paneling, and 4K camera rigs.",
    icon: Mic,
  },
  "Music Suites": {
    description: "Treated vocal booths, live tracking rooms, and analog mixing consoles.",
    icon: Music,
  },
  "Art Workshops": {
    description: "Open-plan maker ateliers, ceramic kilns, and natural-light galleries.",
    icon: Palette,
  },
};

export default function CategoryGrid() {
  return (
    <section className="border-y border-border bg-card/60 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
            Browse by Discipline
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Explore by Studio Category
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Jump straight into purpose-built environments tailored to your production workflow.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STUDIO_CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category];
            const Icon = meta.icon;

            return (
              <Link
                key={category}
                href={`/studios?category=${encodeURIComponent(category)}`}
                className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C87545] hover:shadow-md"
              >
                <div>
                  <div className="flex size-12 items-center justify-center rounded-lg bg-[#C87545]/10 text-[#C87545] transition-colors group-hover:bg-[#C87545] group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-foreground">
                    {category}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {meta.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center text-xs font-semibold text-[#C87545]">
                  <span>Browse Spaces</span>
                  <ArrowRight
                    size={14}
                    className="ml-1 transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}