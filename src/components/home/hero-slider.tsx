"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    tag: "Curated Production Spaces",
    headline: "Book Daylight Cyc Walls & Cinema Sound Stages",
    subtext:
      "Instant hourly access to architect-designed photography studios, grip packages, and acoustic-treated production stages.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: 2,
    tag: "Broadcast-Ready Audio",
    headline: "Record Multi-Cam Podcasts & Mastering Sessions",
    subtext:
      "Step into acoustically isolated podcast lounges and analog-equipped recording suites ready for your next release.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1800&q=80",
  },
  {
    id: 3,
    tag: "Monetize Your Creative Space",
    headline: "Turn Idle Studio Hours Into Recurring Revenue",
    subtext:
      "List your creative workspace in minutes with verified creator bookings, security deposits, and transparent hourly rates.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative w-full overflow-hidden border-b border-border">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-[540px] w-full sm:h-[600px] lg:h-[650px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative flex h-full w-full items-center">
              <img
                src={slide.image}
                alt={slide.headline}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#171717]/70 to-[#171717]/30" />

              <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="max-w-2xl space-y-6 text-white">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide backdrop-blur-md">
                    <Sparkles size={14} className="text-[#C87545]" />
                    <span>{slide.tag}</span>
                  </div>

                  <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                    {slide.headline}
                  </h1>

                  <p className="text-base leading-relaxed text-neutral-200 sm:text-lg">
                    {slide.subtext}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Button
                      size="lg"
                      asChild
                      className="bg-[#C87545] px-7 text-white hover:bg-[#B66538]"
                    >
                      <Link href="/studios">
                        Explore Studios
                        <ArrowRight size={18} className="ml-2" />
                      </Link>
                    </Button>

                    <Button
                      size="lg"
                      variant="outline"
                      asChild
                      className="border-white/30 bg-white/10 px-7 text-white backdrop-blur-sm hover:bg-white hover:text-[#171717]"
                    >
                      <Link href="/studios">Host Your Space</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}