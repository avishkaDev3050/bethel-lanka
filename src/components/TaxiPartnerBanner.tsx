import { ArrowUpRight } from "lucide-react";

export default function TaxiPartnerBanner() {
  return (
    <section aria-labelledby="transport-partner-title" className="bg-moss px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-md border border-gold/50 bg-forest shadow-[0_18px_50px_rgba(16,51,44,0.12)]">
        <div className="grid gap-8 border-l-2 border-gold px-7 py-9 sm:px-10 sm:py-11 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:px-14">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">Sister transport partner</p>
            <h2 id="transport-partner-title" className="mt-3 max-w-3xl font-serif text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Need a Private Chauffeur or Airport Transfer?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">
              Reliable A/C cars, vans, Colombo airport pickups, and dedicated drivers across Sri Lanka via TAXI 4 YOU.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] tracking-wide text-white/70 sm:text-xs">
              {["Airport Pickups", "Private Cars & Vans", "Kandy Base"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2"><span className="h-1 w-1 bg-gold-light" />{item}</li>
              ))}
            </ul>
          </div>
          <a href="https://www.taxiforyou.lk/" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-3 border border-white/30 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-gold-light hover:bg-white/5">
            Visit taxiforyou.lk <ArrowUpRight className="h-4 w-4 text-gold-light" />
          </a>
        </div>
      </div>
    </section>
  );
}
