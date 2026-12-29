"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Home, MessageCircle, Phone, X } from "lucide-react";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "TOURS", href: "/tours" },
  { label: "AI PLANNER", href: "/ai-planner" },
  { label: "HOMESTAY", href: "/homestay" },
  { label: "REVIEWS", href: "/reviews" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isHomeHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        header,
        { y: -18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );
    }, header);

    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 ${
          isHomeHero
            ? "bg-gradient-to-b from-black/75 via-black/40 to-transparent"
            : "bg-[#0B0D0C]/95 backdrop-blur-md border-b border-white/10 shadow-2xl"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Top-Right Utility Row */}
          <div
            className={`hidden lg:flex items-center justify-end gap-5 text-[11px] transition-all duration-300 overflow-hidden ${
              scrolled
                ? "h-0 opacity-0 pointer-events-none"
                : "h-10 opacity-100 pt-2"
            }`}
          >
            <span className="text-white/85">
              Email:{" "}
              <a
                href="mailto:info@bethellanka.com"
                className="underline underline-offset-2 hover:text-[#D4AF6A] transition-colors"
              >
                info@bethellanka.com
              </a>
            </span>

            <span className="h-3 w-px bg-white/25" />

            <a
              href="tel:+94717156616"
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#D4AF6A]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call Us</span>
            </a>

            <a
              href="https://wa.me/94717156616"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#D4AF6A] hover:bg-[#E5C88B] text-[#0B0D0C] font-semibold px-4 py-1.5 text-[11px] tracking-[0.04em] transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Main Navigation Row */}
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-300 ${
              scrolled ? "h-16" : "h-18 sm:h-20"
            }`}
          >
            {/* Brand Logo */}
            <Link
              href="/"
              aria-label="Bethel Lanka Tours home"
              className="inline-flex items-center shrink-0 bg-white/95 rounded-sm px-3 py-1.5 shadow-sm hover:opacity-95 transition-opacity"
            >
              <img
                src="/images/logo.jpg"
                alt="Bethel Lanka Tours"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </Link>

            {/* Right Group: Uppercase Links + Home Circle + Stacked MENU */}
            <div className="flex items-center gap-6 xl:gap-8">
              <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-[12px] font-semibold tracking-[0.12em] transition-colors ${
                        isActive
                          ? "text-[#D4AF6A]"
                          : "text-white hover:text-[#D4AF6A]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-3 shrink-0">
                {/* Circular Home Icon Button */}
                <Link
                  href="/"
                  aria-label="Home"
                  className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors"
                >
                  <Home className="h-4 w-4" />
                </Link>

                {/* Stacked Hamburger MENU Button */}
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open menu"
                  className="inline-flex flex-col items-center justify-center gap-1 group focus:outline-none"
                >
                  <span className="flex flex-col items-end gap-[4px] w-6">
                    <span className="block h-[1.5px] w-6 bg-white group-hover:bg-[#D4AF6A] transition-colors" />
                    <span className="block h-[1.5px] w-4 bg-white group-hover:w-6 group-hover:bg-[#D4AF6A] transition-all" />
                    <span className="block h-[1.5px] w-6 bg-white group-hover:bg-[#D4AF6A] transition-colors" />
                  </span>
                  <span className="text-[9px] font-semibold tracking-[0.16em] text-white group-hover:text-[#D4AF6A] transition-colors">
                    MENU
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-Out Full-Height Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-black/65 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-sm bg-[#0B0D0C] text-white border-l border-white/10 p-8 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/15">
                <div className="bg-white rounded-sm px-3 py-1.5">
                  <img
                    src="/images/logo.jpg"
                    alt="Bethel Lanka Tours"
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="h-9 w-9 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-serif text-3xl font-medium transition-colors ${
                      (link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href))
                        ? "text-[#D4AF6A]"
                        : "text-white hover:text-[#D4AF6A]"
                    }`}
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/15 space-y-3 text-xs text-white/80">
              <p>No. 37, Gamunu Mawatha, Hanthana Place, Kandy</p>
              <a
                href="mailto:info@bethellanka.com"
                className="block hover:text-[#D4AF6A] transition-colors"
              >
                info@bethellanka.com
              </a>
              <a
                href="tel:+94717156616"
                className="block hover:text-[#D4AF6A] transition-colors"
              >
                +94 71 715 6616
              </a>
              <a
                href="https://wa.me/94717156616"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#D4AF6A] hover:bg-[#E5C88B] text-[#0B0D0C] font-semibold py-3 text-xs tracking-[0.12em] uppercase transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}