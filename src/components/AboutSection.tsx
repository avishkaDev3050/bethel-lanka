import Link from "next/link";
import { MapPin } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 px-5 sm:px-8 lg:px-14 bg-obsidian"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-moss-border shadow-2xl">
            <img
              src="/images/sigiriya.jpg"
              alt="About Bethel Lanka Tours in Sri Lanka"
              className="w-full h-80 sm:h-[420px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2 text-xs text-ivory/90">
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              <span>No. 37, Gamunu Mawatha, Hanthana Place, Kandy</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-2">
            About Us
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory leading-tight">
            Crafted in Kandy. Trusted by Travelers Worldwide.
          </h2>
          <p className="text-sm sm:text-base text-fog mt-4 leading-relaxed">
            <strong className="text-ivory font-medium">
              Bethel Lanka Tours Pvt Ltd
            </strong>{" "}
            started with a simple promise: let every traveler{" "}
            <em className="text-gold-light font-serif text-lg">
              arrive as a visitor and depart feeling like family
            </em>
            . Working alongside our family-run{" "}
            <strong className="text-ivory font-medium">Bethel Homestay</strong>{" "}
            and sister transport company{" "}
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-mist hover:underline font-medium"
            >
              TAXI 4 YOU
            </a>
            , we design calm, safe, and authentic Sri Lankan journeys without
            the rush of big-group tourism.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-y border-moss-border py-5">
            <div>
              <p className="font-serif text-3xl font-semibold text-gold">6</p>
              <p className="text-[11px] text-fog mt-0.5">Curated Tour Loops</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-ivory">8+</p>
              <p className="text-[11px] text-fog mt-0.5">Guide Languages</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-emerald-mist">
                24/7
              </p>
              <p className="text-[11px] text-fog mt-0.5">Direct WhatsApp</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/tours"
              className="rounded-full bg-gold hover:bg-gold-light text-obsidian font-semibold text-xs sm:text-sm px-6 py-2.5 transition-all gold-glow"
            >
              Explore Our Tours
            </Link>
            <a
              href="https://wa.me/94717156616"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-moss-border hover:border-emerald-mist/50 text-ivory text-xs sm:text-sm font-medium px-6 py-2.5 transition-all"
            >
              Chat With Rasika
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}