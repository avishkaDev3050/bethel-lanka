"use client";

import { useState } from "react";
import { ArrowUpRight, ShieldCheck, X } from "lucide-react";

const PERKS = [
  "Fixed Price Agreed",
  "Free Waiting Time",
  "No Advance Deposit",
];

export default function TaxiPartnerBanner() {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <section
      aria-labelledby="transport-partner-title"
      className="bg-[#FAF9F6] px-5 py-6 sm:px-8 sm:py-8 lg:px-14 border-t border-[#EAE6DE]"
    >
      <div className="mx-auto max-w-5xl">
        {/* Subtle Ad Label */}
        <div className="mb-1.5 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.22em] text-[#7A817E]">
          <span>Partner Ad &middot; taxiforyou.lk</span>
          <button
            type="button"
            onClick={() => setHidden(true)}
            className="inline-flex items-center gap-1 text-[#7A817E] hover:text-[#111312] transition-colors cursor-pointer"
            aria-label="Hide TAXI 4 YOU advertisement"
          >
            <span>Close</span>
            <X className="h-3 w-3" />
          </button>
        </div>

        {/* Compact Light Ad Strip */}
        <div className="group relative flex flex-col sm:flex-row items-stretch overflow-hidden rounded-sm border border-[#E2DDD3] bg-white shadow-sm transition-colors duration-300 hover:border-[#111312]">
          {/* Small Thumbnail */}
          <div className="relative h-28 sm:h-auto sm:w-44 shrink-0 overflow-hidden">
            <img
              src="/images/taxi-ad.jpg"
              alt="Private chauffeur transfer along the Sri Lanka coast"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
              TAXI 4 YOU
            </span>
          </div>

          {/* Compact Copy */}
          <div className="flex flex-1 flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 pr-10 sm:pr-5">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#0E7C86]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0E7C86]" />
                Sister Fleet &middot; Kandy
              </div>

              <h2
                id="transport-partner-title"
                className="mt-1 font-serif text-xl sm:text-2xl font-medium leading-tight text-[#111312]"
              >
                Private Chauffeur or{" "}
                <span className="italic text-[#9A7A3F]">Airport Transfer?</span>
              </h2>

              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#525A57]">
                {PERKS.map((perk) => (
                  <li key={perk} className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3 w-3 text-[#0E7C86] shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#111312] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-[#9A7A3F]"
            >
              <span>Visit Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Top-Right Close Icon Button */}
          <button
            type="button"
            onClick={() => setHidden(true)}
            aria-label="Close advertisement"
            className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-sm text-[#7A817E] transition-colors hover:bg-[#111312] hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}