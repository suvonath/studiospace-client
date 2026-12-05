
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";

import type { Studio } from "@/types/studio";
import { api } from "@/lib/api";
import {
  StudioCard,
  StudioCardSkeleton,
} from "@/components/studios/studio-card";
import { Button } from "@/components/ui/button";

export default function FeaturedStudios() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const res = await api<{ data: Studio[] }>(
          "/api/studios?limit=6"
        );

        setStudios(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Failed to fetch featured studios:", error);
      } finally {
        setLoading(false);
      }
    }

    void loadFeatured();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
            Curated Selection
          </p>

          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Creative Studios
          </h2>

          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Top-rated production spaces verified for lighting control,
            acoustic isolation, and reliable host support.
          </p>
        </div>

        <Button variant="outline" asChild className="self-start sm:self-auto">
          <Link href="/studios">
            View All Workspaces
            <ArrowUpRight size={16} className="ml-1.5" />
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <StudioCardSkeleton key={i} />
          ))}
        </div>
      ) : studios.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <StudioCard key={studio._id} studio={studio} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <Building2 size={36} className="text-[#C87545]" />

          <h3 className="mt-4 font-heading text-xl font-bold">
            No Studios Listed Yet
          </h3>

          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Be the first host to publish a creative studio or check back
            shortly as new production spaces are added.
          </p>

          <Button
            asChild
            className="mt-6 bg-[#C87545] text-white hover:bg-[#B66538]"
          >
            <Link href="/add-studio">List Your Studio</Link>
          </Button>
        </div>
      )}
    </section>
  );
}
