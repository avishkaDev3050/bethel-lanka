"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Compass, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Transfers", href: "#transfers" },
  { label: "AI Planner", href: "#ai-concierge" },
  { label: "Homestay", href: "#homestay" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10">
      <nav
        ref={navRef}
        className="mx-auto max-w-6xl glass-nav rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3"
      >
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-2.5 shrink-0">
          <span className="w-7 h-7 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center">
            <Compass className="w-4 h-4 text-gold" />
          </span>
          <span className="text-sm sm:text-base font-semibold tracking-[0.18em] text-ivory">
            BETHEL LANKA
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7 text-sm text-fog">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-ivory transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="#transfers"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-moss/90 border border-moss-border hover:border-emerald-mist/50 px-3.5 py-1.5 text-xs font-medium tracking-wider text-ivory transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-mist animate-pulse" />
            TAXI 4 YOU
          </a>
          <a
            href="https://wa.me/94717156616"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold hover:bg-gold-light text-obsidian font-semibold text-xs sm:text-sm px-4 sm:px-5 py-1.5 sm:py-2 transition-all gold-glow"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-9 h-9 rounded-full bg-moss border border-moss-border flex items-center justify-center text-ivory"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-auto max-w-6xl mt-2 glass-nav rounded-2xl p-4 flex flex-col gap-3 text-sm text-ivory">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 px-2 rounded-lg hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#transfers"
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-mist/15 border border-emerald-mist/40 text-emerald-mist py-2 text-xs font-semibold tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-mist animate-pulse" />
            TAXI 4 YOU
          </a>
        </div>
      )}
    </header>
  );
}