import { ArrowUpRight, ShieldCheck } from "lucide-react";

const PERKS = [
  "Fixed Price Agreed",
  "Free Waiting Time",
  "No Advance Deposit",
];

export default function TaxiPartnerBanner() {
  return (
    <section
      aria-labelledby="transport-partner-title"
      className="bg-[#10332C] px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Subtle Ad Label */}
        <div className="mb-2.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-white/45">
          <span>Partner Advertisement</span>
          <span>taxiforyou.lk</span>
        </div>

        {/* Magazine-Style Split Ad Card */}
        <div className="group relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-sm border border-[#D4AF6A]/45 bg-[#0A221D] shadow-2xl">
          {/* Left Campaign Copy */}
          <div className="relative z-10 lg:col-span-7 flex flex-col justify-center p-8 sm:p-11 lg:p-14 border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="inline-flex w-fit items-center gap-2 border border-[#2DD4A0]/40 bg-[#2DD4A0]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2DD4A0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4A0] animate-pulse" />
              TAXI 4 YOU &middot; Sister Fleet
            </div>

            <h2
              id="transport-partner-title"
              className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.08] text-white"
            >
              Need a Private Chauffeur or{" "}
              <span className="italic text-[#D4AF6A]">Airport Transfer?</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
              Air-conditioned cars, spacious vans, Colombo airport pickups, and
              experienced Sri Lankan drivers—booked directly with our Kandy-based
              sister fleet.
            </p>

            {/* Real Selling Points */}
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-white/85">
              {PERKS.map((perk) => (
                <li key={perk} className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2DD4A0] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://www.taxiforyou.lk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#D4AF6A] hover:bg-[#E5C88B] text-[#10332C] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Visit taxiforyou.lk</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <span className="text-[11px] text-white/55 tracking-wide">
                Cars &middot; Vans &middot; Airport Pickups
              </span>
            </div>
          </div>

          {/* Right Visual Ad Panel */}
          <div className="relative lg:col-span-5 min-h-[260px] lg:min-h-full overflow-hidden">
            <img
              src="/images/taxi-ad.jpg"
              alt="Private chauffeur transfer along the Sri Lanka coast"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(10,34,29,0.55) 0%, rgba(10,34,29,0.12) 55%, rgba(10,34,29,0.45) 100%)",
              }}
            />

            {/* Corner Brand Stamp */}
            <div className="absolute bottom-5 right-5 border border-white/30 bg-black/45 backdrop-blur-xs px-4 py-2 text-right">
              <p className="text-[11px] font-bold tracking-[0.16em] text-white">
                TAXI 4 YOU
              </p>
              <p className="text-[10px] tracking-[0.12em] text-[#2DD4A0]">
                PRIVATE FLEET &middot; KANDY
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}