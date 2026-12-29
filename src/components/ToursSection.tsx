"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Info } from "lucide-react";
import { TOURS, type TourCategory } from "@/data/tours";

gsap.registerPlugin(ScrollTrigger);

const FILTERS: { label: string; value: "all" | TourCategory }[] = [
  { label: "All Tours (6)", value: "all" },
  { label: "3–5 Days", value: "short" },
  { label: "8–9 Days", value: "classic" },
  { label: "16-Day Private", value: "private" },
];

export default function ToursSection() {
  const [filter, setFilter] = useState<"all" | TourCategory>("all");
  const sectionRef = useRef<HTMLElement>(null);

  const visibleTours =
    filter === "all" ? TOURS : TOURS.filter((tour) => tour.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tour-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      id="tours"
      ref={sectionRef}
      className="editorial-section py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-obsidian"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header & Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold mb-3">
              Handcrafted Itineraries
            </p>
            <span className="mb-4 block h-px w-12 bg-gold" />
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
              Signature Sri Lanka Tours
            </h2>
            <p className="text-sm sm:text-base text-fog mt-2 max-w-xl">
              Transparent starting prices, small-group or private chauffeur
              tours, and dedicated day-by-day itinerary pages.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`rounded-full px-4 py-2 text-xs transition-all ${
                    active
                      ? "font-semibold bg-gold text-obsidian"
                      : "font-medium bg-moss border border-moss-border text-fog hover:border-gold hover:text-ivory"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTours.map((tour) => (
            <article
              key={tour.id}
              className="tour-card glass-card rounded-md overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-xl"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={tour.img}
                  alt={tour.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-transparent to-black/20" />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-forest/75 backdrop-blur-md border border-white/25 px-3 py-1 text-[11px] font-medium text-white">
                  {tour.duration}
                </span>
                <span className="absolute top-3.5 right-3.5 rounded-full bg-gold/90 text-obsidian px-2.5 py-1 text-[11px] font-semibold">
                  {tour.code}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="font-serif text-2xl font-semibold text-ivory leading-tight">
                  {tour.name}
                </h3>
                <p className="text-[11px] text-emerald-mist mt-1">
                  {tour.group} &middot; {tour.guide}
                </p>
                <p className="text-xs text-fog mt-3 leading-relaxed flex-1">
                  {tour.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-moss-border flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-fog">
                      Starting From
                    </p>
                    <p className="text-xl font-serif font-semibold text-gold">
                      {tour.priceLabel}
                    </p>
                  </div>
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-moss hover:bg-gold hover:text-obsidian border border-moss-border hover:border-gold text-ivory text-xs font-semibold px-4 py-2 transition-all"
                  >
                    <span>View Tour</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Transparency Callout */}
        <div className="mt-10 glass-card rounded-md p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 text-gold" />
            </span>
            <div>
              <p className="text-sm font-medium text-ivory">
                Upfront Inclusions &amp; Train Tickets
              </p>
              <p className="text-xs text-fog mt-1 leading-relaxed">
                Site entrance tickets (~USD 140 per person on shorter cultural
                routes) are excluded and payable at sites. Kandy–Ella 2nd-class
                reserved train seats are included where applicable.
              </p>
            </div>
          </div>
          <Link
            href="/tours"
            className="shrink-0 rounded-full border border-gold/45 hover:bg-gold hover:text-obsidian text-gold text-xs font-semibold px-4 py-2 transition-all"
          >
            All Tours &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
