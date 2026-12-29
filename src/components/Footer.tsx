import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-forest bg-forest py-16 px-5 sm:px-8 lg:px-14 text-white">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-white px-4 py-2 shadow-sm hover:opacity-95 transition-opacity"
          >
            <img
              src="/images/logo.jpg"
              alt="Bethel Lanka Tours"
              className="h-7 w-auto object-contain"
            />
          </Link>
          <p className="text-xs text-white/70 mt-4 leading-relaxed max-w-xs">
            Bethel Lanka Tours Pvt Ltd &amp; sister fleet{" "}
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gold-light hover:underline"
            >
              TAXI 4 YOU
            </a>
            . Tailor-made private tours, safaris, homestay hospitality, and
            chauffeur transfers from Kandy.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-3">
            Quick Links
          </p>
          <div className="flex flex-col gap-2 text-xs text-white/70">
            <Link href="/tours" className="hover:text-white transition-colors">
              Sri Lanka Tour Packages
            </Link>
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              TAXI 4 YOU Transfers
            </a>
            <Link
              href="/ai-planner"
              className="hover:text-white transition-colors"
            >
              AI Travel Concierge
            </Link>
            <Link
              href="/homestay"
              className="hover:text-white transition-colors"
            >
              Bethel Homestay Kandy
            </Link>
            <Link href="/reviews" className="hover:text-white transition-colors">
              Tripadvisor Reviews
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-3">
            Direct Contact
          </p>
          <p className="text-xs text-white/70">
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
              className="rounded-full bg-emerald-mist border border-emerald-mist text-white text-xs font-medium px-4 py-1.5 hover:bg-white hover:text-forest transition-all"
            >
              WhatsApp Chat
            </a>
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium px-4 py-1.5 hover:border-gold/50 transition-all"
            >
              taxiforyou.lk
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/60">
        <span>&copy; 2026 Bethel Lanka Tours Pvt Ltd. All rights reserved.</span>
        <span>Kandy, Sri Lanka</span>
      </div>
    </footer>
  );
}
