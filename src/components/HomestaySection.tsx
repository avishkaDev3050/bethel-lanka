import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";

const STAY_PERKS = [
  "Hosted by Rasika & Dilini",
  "Authentic Sri Lankan Meals",
  "Hanthana Place, Kandy",
];

export default function HomestaySection() {
  return (
    <section
      id="homestay"
      aria-labelledby="homestay-ad-title"
      className="bg-[#10332C] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Subtle Ad Label */}
        <div className="mb-2.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-white/45">
          <span>Featured Stay Advertisement</span>
          <span>Kandy &middot; Sri Lanka</span>
        </div>

        {/* Mirrored Magazine-Style Split Ad Card */}
        <div className="group relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-sm border border-[#D4AF6A]/45 bg-[#0A221D] shadow-2xl">
          {/* Left Visual Ad Panel */}
          <div className="relative lg:col-span-5 min-h-[280px] lg:min-h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
            <img
              src="/images/homestay-ad.jpg"
              alt="Evening view of Kandy Lake and misty hills near Bethel Homestay"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(270deg, rgba(10,34,29,0.5) 0%, rgba(10,34,29,0.12) 55%, rgba(10,34,29,0.45) 100%)",
              }}
            />

            {/* Corner Brand Stamp */}
            <div className="absolute bottom-5 left-5 border border-white/30 bg-black/45 backdrop-blur-xs px-4 py-2 text-left">
              <p className="text-[11px] font-bold tracking-[0.16em] text-white">
                BETHEL HOMESTAY
              </p>
              <p className="text-[10px] tracking-[0.12em] text-[#D4AF6A]">
                HANTHANA PLACE &middot; KANDY
              </p>
            </div>
          </div>

          {/* Right Campaign Copy */}
          <div className="relative z-10 lg:col-span-7 flex flex-col justify-center p-8 sm:p-11 lg:p-14">
            <div className="inline-flex w-fit items-center gap-2 border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A]" />
              Our Family Stay &middot; Kandy
            </div>

            <h2
              id="homestay-ad-title"
              className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.08] text-white"
            >
              Arrive as a Visitor,{" "}
              <span className="italic text-[#D4AF6A]">
                Depart Feeling Like Family
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
              Personally overseen in Kandy by{" "}
              <strong className="text-white font-medium">Rasika</strong>,{" "}
              <strong className="text-white font-medium">Dilini</strong>, and our
              trusted team including{" "}
              <strong className="text-white font-medium">Sajith</strong>. Clean,
              welcoming rooms with home-cooked Sri Lankan cuisine—plus trusted
              partner hotels across the island.
            </p>

            {/* Key Highlights */}
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-white/85">
              {STAY_PERKS.map((perk) => (
                <li key={perk} className="inline-flex items-center gap-2">
                  <Home className="h-3.5 w-3.5 text-[#D4AF6A] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            {/* Compact Partner Hotels & Address Line */}
            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[11px] text-white/65 leading-relaxed">
              <div>
                <p className="font-semibold uppercase tracking-[0.14em] text-[#D4AF6A] mb-1">
                  Partner Hotels
                </p>
                <p>
                  Sigiriyana by Thilanka &middot; Hotel Topaz &middot; 88th Ella
                  &middot; Pegasus Reef &middot; Horathapola Estate &middot;
                  Mahoora Camp
                </p>
              </div>
              <div>
                <p className="font-semibold uppercase tracking-[0.14em] text-[#2DD4A0] mb-1">
                  Kandy Office
                </p>
                <p>No. 37, Gamunu Mawatha, Hanthana Place, Kandy</p>
                <p className="text-white/90 mt-0.5">
                  +94 71 715 6616 &middot; +94 76 112 2133
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/homestay"
                className="inline-flex items-center gap-2.5 bg-[#D4AF6A] hover:bg-[#E5C88B] text-[#10332C] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Explore Bethel Homestay</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href="https://wa.me/94717156616"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 hover:border-[#D4AF6A] px-5 py-3 text-xs font-medium tracking-[0.06em] text-white hover:text-[#D4AF6A] transition-colors"
              >
                Book Direct on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}