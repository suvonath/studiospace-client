"use client";

import { useState } from "react";
import Link from "next/link";
import { Aperture, ArrowRight } from "lucide-react";
import { SiInstagram, SiYoutube } from "react-icons/si";import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Explore Studios", href: "/studios" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "About Us", href: "/about-us" },
];

const studioCategories = [
  { name: "Photo Studios", slug: "Photo Studio" },
  { name: "Sound Stages", slug: "Film Stage" },
  { name: "Podcast Rooms", slug: "Podcast Lounge" },
  { name: "Music Suites", slug: "Music Suite" },
  { name: "Art Workshops", slug: "Workshop" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Subscribed! You'll receive curated studio drops and creator tips.");
    setEmail("");
  };

  return (
    <footer className="mt-auto border-t border-border bg-card text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Aperture size={21} />
              </span>
              <span className="font-heading text-xl font-bold tracking-tight">
                Studio<span className="text-[#C87545]">Space</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-muted-foreground">
              The peer-to-peer marketplace connecting filmmakers, photographers,
              podcasters, and musicians with inspiring, production-ready creative spaces.
            </p>

            {/* Social Links (with new X logo) */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow StudioSpace on X"
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[#C87545] hover:text-[#C87545]"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-4 fill-current"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow StudioSpace on Instagram"
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[#C87545] hover:text-[#C87545]"
              >
                <SiInstagram  size={17} />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Subscribe to StudioSpace on YouTube"
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[#C87545] hover:text-[#C87545]"
              >
                <SiYoutube  size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-[#C87545]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Popular Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {studioCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/studios?category=${encodeURIComponent(cat.slug)}`}
                    className="text-muted-foreground transition-colors hover:text-[#C87545]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Creator Dispatch
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Get notified when new cyc walls, sound stages, and recording suites go live.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <Input
                type="email"
                placeholder="you@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address for newsletter"
                className="bg-background"
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Subscribe"
                className="shrink-0 bg-[#C87545] text-white hover:bg-[#B66538]"
              >
                <ArrowRight size={18} />
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Terms */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 StudioSpace Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about-us" className="transition-colors hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="/about-us" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/how-it-works" className="transition-colors hover:text-foreground">
              Host Protection
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}