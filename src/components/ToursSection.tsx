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
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      id="tours"
      ref={sectionRef}
      className="py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-[#FAF9F6] text-[#111312] border-t border-[#E5E1D8]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial Header & Minimal Underline Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 pb-6 border-b border-[#E2DDD3]">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9A7A3F] font-semibold mb-3">
              Your Journey, Your Plan
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#111312] leading-[1.06]">
              Signature Sri Lanka Tours
            </h2>
            <p className="text-sm sm:text-base text-[#4F5654] mt-3 leading-relaxed">
              Curated small-group and private chauffeur itineraries with clear
              inclusions and dedicated day-by-day pages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`relative pb-2 text-xs tracking-[0.12em] uppercase transition-colors ${
                    active
                      ? "font-semibold text-[#111312]"
                      : "font-medium text-[#6B7370] hover:text-[#111312]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#9A7A3F] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* TikTok-Ratio Portrait Editorial Tour Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visibleTours.map((tour) => (
            <Link
              key={tour.id}
              href={`/tours/${tour.slug}`}
              className="tour-card group block focus:outline-none"
            >
              <article className="relative flex aspect-[9/15] w-full flex-col justify-between overflow-hidden rounded-sm border border-[#E2DDD3] bg-[#111312] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#111312] hover:shadow-2xl">
                {/* Background Photo */}
                <img
                  src={tour.img}
                  alt={tour.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Default Subtle Gradient Scrim */}
                <div
                  className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(17,19,18,0.42) 0%, rgba(17,19,18,0.08) 42%, rgba(17,19,18,0.88) 100%)",
                  }}
                />

                {/* Pure Black Fill Overlay on Hover */}
                <div className="absolute inset-0 bg-[#111312] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100" />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-start justify-between p-6">
                  <span className="border border-white/40 bg-black/25 backdrop-blur-xs px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 group-hover:border-[#D4AF6A]/45 group-hover:bg-[#D4AF6A]/10 group-hover:text-[#D4AF6A]">
                    {tour.duration}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#D4AF6A]">
                    {tour.code}
                  </span>
                </div>

                {/* Bottom Editorial Copy */}
                <div className="relative z-10 p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2DD4A0]">
                    {tour.group} &middot; {tour.guide}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium leading-tight text-white">
                    {tour.name}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/80 line-clamp-3 group-hover:text-white/75">
                    {tour.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/20 transition-colors duration-300 group-hover:border-white/15 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-white/65">
                        Starting From
                      </p>
                      <p className="font-serif text-2xl font-semibold text-[#D4AF6A]">
                        {tour.priceLabel}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                      <span>View More</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Clean Editorial Transparency Strip */}
        <div className="mt-10 rounded-sm border border-[#E2DDD3] bg-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#9A7A3F]/35 bg-[#9A7A3F]/10 text-[#9A7A3F]">
              <Info className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#111312]">
                Upfront Inclusions &amp; Scenic Train Tickets
              </p>
              <p className="text-xs text-[#525A57] mt-1 leading-relaxed">
                Site entrance tickets (~USD 140 per person on shorter cultural
                routes) are excluded and payable at sites. Kandy–Ella 2nd-class
                reserved train seats are included where applicable.
              </p>
            </div>
          </div>
          <Link
            href="/tours"
            className="shrink-0 rounded-sm border border-[#111312] bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111312] hover:bg-[#111312] hover:text-white transition-colors duration-300"
          >
            All Tours &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}