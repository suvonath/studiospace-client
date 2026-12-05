import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center sm:px-8">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-[#C87545]/12 text-[#C87545]">
        <Compass size={30} />
      </span>

      <p className="mt-6 font-heading text-6xl font-bold tracking-tight text-[#C87545]">
        404
      </p>
      <h1 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
        This page is off the map
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        The page you’re looking for doesn’t exist, was moved, or the link is no
        longer valid. Let’s get you back to a space that does.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          asChild
          className="gap-2 bg-[#C87545] text-white hover:bg-[#B66538]"
        >
          <Link href="/">
            <Home size={15} />
            Return to Home
          </Link>
        </Button>
        <Button asChild variant="outline" className="gap-2">
          <Link href="/studios">
            <Search size={15} />
            Browse studios
          </Link>
        </Button>
      </div>
    </div>
  );
}