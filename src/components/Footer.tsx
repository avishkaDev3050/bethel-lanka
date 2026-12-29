import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B0D0C] text-white border-t border-white/10">
      {/* Top Editorial CTA Band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 py-14 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF6A] font-semibold mb-3">
              Begin Your Journey
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.08] text-white">
              Plan Your Private Sri Lankan Escape{" "}
              <span className="italic text-[#D4AF6A]">From Kandy</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/94717156616"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0D0C] transition-colors duration-300 hover:bg-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Rasika</span>
            </a>
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              <span>Explore Tours</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer Grid */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 py-16 sm:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
        {/* Column 1: Brand */}
        <div className="lg:col-span-4 space-y-5">
          <Link
            href="/"
            className="inline-flex items-center rounded-sm bg-white px-4 py-2.5 shadow-sm hover:opacity-95 transition-opacity"
          >
            <img
              src="/images/logo.jpg"
              alt="Bethel Lanka Tours"
              className="h-8 w-auto object-contain"
            />
          </Link>

          <p className="text-sm leading-7 text-white/65 max-w-sm">
            Bethel Lanka Tours Pvt Ltd crafts tailor-made private and
            small-group journeys across Sri Lanka—paired with family hospitality
            at Bethel Homestay and private fleet transfers by{" "}
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#D4AF6A] underline underline-offset-4 transition-colors"
            >
              TAXI 4 YOU
            </a>
            .
          </p>

          <div className="pt-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#2DD4A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4A0]" />
            <span>Rooted in Kandy &middot; Sri Lanka</span>
          </div>
        </div>

        {/* Column 2: Explore */}
        <div className="lg:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF6A] font-semibold mb-5">
            Explore
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/tours" className="hover:text-white transition-colors">
                Tour Packages
              </Link>
            </li>
            <li>
              <Link
                href="/ai-planner"
                className="hover:text-white transition-colors"
              >
                AI Concierge
              </Link>
            </li>
            <li>
              <Link
                href="/homestay"
                className="hover:text-white transition-colors"
              >
                Bethel Homestay
              </Link>
            </li>
            <li>
              <Link
                href="/reviews"
                className="hover:text-white transition-colors"
              >
                Guest Reviews
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="lg:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF6A] font-semibold mb-5">
            Experiences
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <Link href="/tours" className="hover:text-white transition-colors">
                Cultural &amp; Heritage Tours
              </Link>
            </li>
            <li>
              <Link href="/tours" className="hover:text-white transition-colors">
                Hill Country &amp; Scenic Rail
              </Link>
            </li>
            <li>
              <Link href="/tours" className="hover:text-white transition-colors">
                Private Wildlife Safaris
              </Link>
            </li>
            <li>
              <Link href="/tours" className="hover:text-white transition-colors">
                Southern Coast Escapes
              </Link>
            </li>
            <li>
              <a
                href="https://www.taxiforyou.lk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#2DD4A0] transition-colors"
              >
                <span>TAXI 4 YOU Transfers</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Direct Contact */}
        <div className="lg:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF6A] font-semibold mb-5">
            Direct Contact
          </p>

          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#D4AF6A] shrink-0 mt-1" />
              <span className="leading-relaxed">
                No. 37, Gamunu Mawatha, Hanthana Place, Kandy, Sri Lanka
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#D4AF6A] shrink-0" />
              <a
                href="mailto:info@bethellanka.com"
                className="hover:text-white transition-colors"
              >
                info@bethellanka.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-[#D4AF6A] shrink-0 mt-1" />
              <div className="space-y-0.5 text-white/85">
                <a
                  href="tel:+94717156616"
                  className="block hover:text-[#D4AF6A] transition-colors"
                >
                  +94 71 715 6616
                </a>
                <a
                  href="tel:+94761122133"
                  className="block hover:text-[#D4AF6A] transition-colors"
                >
                  +94 76 112 2133
                </a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#070808]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <span>
            &copy; 2026 Bethel Lanka Tours Pvt Ltd. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Sister Fleet: taxiforyou.lk
            </a>
            <span>Hanthana Place, Kandy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}