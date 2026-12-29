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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHomeHero
            ? "bg-gradient-to-b from-black/75 via-black/35 to-transparent text-white"
            : "bg-[#FAF9F6]/96 backdrop-blur-md text-[#111312] border-b border-[#DFDAD0] shadow-[0_14px_34px_rgba(17,19,18,0.14)]"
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
            <span className={isHomeHero ? "text-white/85" : "text-[#4F5654]"}>
              Email:{" "}
              <a
                href="mailto:info@bethellanka.com"
                className={`underline underline-offset-2 transition-colors ${
                  isHomeHero
                    ? "text-white hover:text-[#D4AF6A]"
                    : "text-[#111312] hover:text-[#9A7A3F]"
                }`}
              >
                info@bethellanka.com
              </a>
            </span>

            <span
              className={`h-3.5 w-px ${
                isHomeHero ? "bg-white/25" : "bg-[#D4CFC5]"
              }`}
            />

            <a
              href="tel:+94717156616"
              className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                isHomeHero
                  ? "text-white hover:text-[#D4AF6A]"
                  : "text-[#111312] hover:text-[#9A7A3F]"
              }`}
            >
              <Phone
                className={`h-3.5 w-3.5 ${
                  isHomeHero ? "text-[#D4AF6A]" : "text-[#9A7A3F]"
                }`}
              />
              <span>Call Us</span>
            </a>

            <a
              href="https://wa.me/94717156616"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-sm font-semibold px-4 py-1.5 text-[11px] tracking-[0.04em] transition-colors duration-300 ${
                isHomeHero
                  ? "bg-[#D4AF6A] hover:bg-[#E5C88B] text-[#0B0D0C]"
                  : "bg-[#111312] hover:bg-[#9A7A3F] text-white"
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Main Navigation Row — Balanced Height on Scroll */}
          <div className="flex items-center justify-between gap-4 h-20 sm:h-[86px] transition-all duration-300">
            {/* Brand Logo */}
            <Link
              href="/"
              aria-label="Bethel Lanka Tours home"
              className={`inline-flex items-center shrink-0 rounded-sm px-3.5 py-2 transition-all ${
                isHomeHero
                  ? "bg-white/95 shadow-sm hover:opacity-95"
                  : "bg-white border border-[#E4DDD0] shadow-xs hover:border-[#9A7A3F]/50"
              }`}
            >
              <img
                src="/images/logo.jpg"
                alt="Bethel Lanka Tours"
                className="h-8 sm:h-9 w-auto object-contain"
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
                      className={`relative py-1 text-[12px] font-semibold tracking-[0.13em] transition-colors ${
                        isHomeHero
                          ? isActive
                            ? "text-[#D4AF6A]"
                            : "text-white hover:text-[#D4AF6A]"
                          : isActive
                            ? "text-[#9A7A3F]"
                            : "text-[#111312] hover:text-[#9A7A3F]"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[1.5px] transition-transform duration-300 origin-left ${
                          isHomeHero ? "bg-[#D4AF6A]" : "bg-[#9A7A3F]"
                        } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-3.5 shrink-0">
                {/* Circular Home Icon Button */}
                <Link
                  href="/"
                  aria-label="Home"
                  className={`hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                    isHomeHero
                      ? "border-white/45 text-white hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
                      : "border-[#D4CFC5] bg-white text-[#111312] hover:bg-[#111312] hover:border-[#111312] hover:text-white"
                  }`}
                >
                  <Home className="h-4 w-4" />
                </Link>

                {/* Stacked Hamburger MENU Button */}
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open menu"
                  className="inline-flex flex-col items-center justify-center gap-1.5 group focus:outline-none cursor-pointer"
                >
                  <span className="flex flex-col items-end gap-[4px] w-6">
                    <span
                      className={`block h-[1.75px] w-6 transition-colors ${
                        isHomeHero
                          ? "bg-white group-hover:bg-[#D4AF6A]"
                          : "bg-[#111312] group-hover:bg-[#9A7A3F]"
                      }`}
                    />
                    <span
                      className={`block h-[1.75px] w-4 group-hover:w-6 transition-all ${
                        isHomeHero
                          ? "bg-white group-hover:bg-[#D4AF6A]"
                          : "bg-[#111312] group-hover:bg-[#9A7A3F]"
                      }`}
                    />
                    <span
                      className={`block h-[1.75px] w-6 transition-colors ${
                        isHomeHero
                          ? "bg-white group-hover:bg-[#D4AF6A]"
                          : "bg-[#111312] group-hover:bg-[#9A7A3F]"
                      }`}
                    />
                  </span>
                  <span
                    className={`text-[9px] font-bold tracking-[0.16em] transition-colors ${
                      isHomeHero
                        ? "text-white group-hover:text-[#D4AF6A]"
                        : "text-[#111312] group-hover:text-[#9A7A3F]"
                    }`}
                  >
                    MENU
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-Out Full-Height Light Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-black/45 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-sm bg-[#FAF9F6] text-[#111312] border-l border-[#DFDAD0] p-8 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E4DDD0]">
                <div className="bg-white rounded-sm px-3.5 py-2 border border-[#E4DDD0]">
                  <img
                    src="/images/logo.jpg"
                    alt="Bethel Lanka Tours"
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="h-10 w-10 rounded-full border border-[#D4CFC5] bg-white flex items-center justify-center text-[#111312] hover:bg-[#111312] hover:border-[#111312] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-5">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`font-serif text-3xl font-medium transition-colors ${
                        isActive
                          ? "text-[#9A7A3F]"
                          : "text-[#111312] hover:text-[#9A7A3F]"
                      }`}
                    >
                      {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#E4DDD0] space-y-3 text-xs text-[#4F5654]">
              <p>No. 37, Gamunu Mawatha, Hanthana Place, Kandy</p>
              <a
                href="mailto:info@bethellanka.com"
                className="block font-medium text-[#111312] hover:text-[#9A7A3F] transition-colors"
              >
                info@bethellanka.com
              </a>
              <a
                href="tel:+94717156616"
                className="block font-medium text-[#111312] hover:text-[#9A7A3F] transition-colors"
              >
                +94 71 715 6616
              </a>
              <a
                href="https://wa.me/94717156616"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#111312] hover:bg-[#9A7A3F] text-white font-semibold py-3.5 text-xs tracking-[0.12em] uppercase transition-colors duration-300"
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