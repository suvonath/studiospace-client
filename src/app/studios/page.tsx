"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Search, SearchX, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  StudioCard,
  StudioCardSkeleton,
} from "@/components/studios/studio-card";
import { api, errorMessage } from "@/lib/api";
import { STUDIO_CATEGORIES, type Studio } from "@/types/studio";

const TABS = ["All", ...STUDIO_CATEGORIES] as const;

function StudiosContent() {
  const searchParams = useSearchParams();

  const [category, setCategory] = useState<string>(
    searchParams.get("category") ?? "All",
  );
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  // Debounce so typing doesn't fire a request per keystroke.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 350);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (category !== "All") params.set("category", category);
        if (debouncedQuery.trim()) params.set("search", debouncedQuery.trim());

        const res = await api<{ data: Studio[] }>(
          `/api/studios?${params.toString()}`,
          { signal: controller.signal },
        );
        setStudios(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        if (
          error instanceof Error &&
          (error.name === "AbortError" || error.name === "CanceledError")
        ) {
          return;
        }

        console.error("Failed to load studios:", error);
        toast.error(errorMessage(error, "Could not load studios"));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void load();
    return () => controller.abort();
  }, [category, debouncedQuery]);

  const showEmpty = !loading && studios.length === 0;

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#C87545]">
        Explore
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        Creative Studios Near You
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
        Filter by category, search by city or space name, and book a
        production-ready room by the hour.
      </p>

      {/* Search */}
      <div className="relative mt-8 max-w-xl">
        <Search
          size={17}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, city or category…"
          aria-label="Search studios"
          className="h-11 bg-background pl-10 pr-10"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Studio categories"
        className="mt-6 flex flex-wrap gap-2"
      >
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={category === tab}
            onClick={() => setCategory(tab)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              category === tab
                ? "border-[#C87545] bg-[#C87545] text-white"
                : "border-border bg-background text-muted-foreground hover:border-[#C87545] hover:text-[#C87545]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <StudioCardSkeleton key={index} />
          ))}
        </div>
      ) : showEmpty ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-20 text-center">
          <SearchX size={36} className="text-[#C87545]" />
          <h2 className="mt-4 font-heading text-xl font-bold">
            No studios match your search
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Try a different category or clear the search to see every listed
            workspace.
          </p>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <>
          <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
            {studios.length} {studios.length === 1 ? "studio" : "studios"} found
          </p>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studios.map((studio) => (
              <StudioCard key={studio._id} studio={studio} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function StudiosPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="h-4 w-24 animate-pulse rounded bg-muted" />
          <div className="mt-3 h-9 w-72 animate-pulse rounded bg-muted" />
          <div className="mt-6 h-11 w-full max-w-xl animate-pulse rounded bg-muted" />
        </div>
      }
    >
      <StudiosContent />
    </Suspense>
  );
}
