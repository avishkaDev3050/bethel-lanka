import Link from "next/link";
import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-moss-border bg-[#070B0A] py-14 px-5 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center">
              <Compass className="w-4 h-4 text-gold" />
            </span>
            <span className="text-sm font-semibold tracking-[0.18em] text-ivory">
              BETHEL LANKA
            </span>
          </div>
          <p className="text-xs text-fog mt-4 leading-relaxed max-w-xs">
            Bethel Lanka Tours Pvt Ltd &amp; sister fleet{" "}
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-mist hover:underline"
            >
              TAXI 4 YOU
            </a>
            . Tailor-made private tours, safaris, homestay hospitality, and
            chauffeur transfers from Kandy.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
            Quick Links
          </p>
          <div className="flex flex-col gap-2 text-xs text-fog">
            <Link href="/tours" className="hover:text-ivory transition-colors">
              Sri Lanka Tour Packages
            </Link>
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ivory transition-colors"
            >
              TAXI 4 YOU Transfers
            </a>
            <Link
              href="/ai-planner"
              className="hover:text-ivory transition-colors"
            >
              AI Travel Concierge
            </Link>
            <Link
              href="/homestay"
              className="hover:text-ivory transition-colors"
            >
              Bethel Homestay Kandy
            </Link>
            <Link href="/reviews" className="hover:text-ivory transition-colors">
              Tripadvisor Reviews
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
            Direct Contact
          </p>
          <p className="text-xs text-fog">
            No. 37, Gamunu Mawatha, Hanthana Place, Kandy
          </p>
          <p className="text-xs text-ivory mt-2">info@bethellanka.com</p>
          <p className="text-xs text-ivory mt-1">
            +94 71 715 6616 &middot; +94 76 112 2133
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href="https://wa.me/94717156616"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald-mist/15 border border-emerald-mist/40 text-emerald-mist text-xs font-medium px-4 py-1.5 hover:bg-emerald-mist hover:text-obsidian transition-all"
            >
              WhatsApp Chat
            </a>
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-moss border border-moss-border text-ivory text-xs font-medium px-4 py-1.5 hover:border-gold/50 transition-all"
            >
              taxiforyou.lk
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-10 pt-6 border-t border-moss-border/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-fog">
        <span>&copy; 2026 Bethel Lanka Tours Pvt Ltd. All rights reserved.</span>
        <span>Kandy, Sri Lanka</span>
      </div>
    </footer>
  );
}