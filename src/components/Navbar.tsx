"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/", external: false },
  { label: "Tours", href: "/tours", external: false },
  { label: "AI Planner", href: "/ai-planner", external: false },
  { label: "Homestay", href: "/homestay", external: false },
  { label: "Reviews", href: "/reviews", external: false },
  { label: "Transfers", href: "https://www.taxiforyou.lk/", external: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10">
      <nav
        ref={navRef}
        className="mx-auto max-w-6xl glass-nav rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-3"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center shrink-0 rounded-full bg-white px-3 py-1.5 shadow-sm hover:opacity-95 transition-opacity"
        >
          <img
            src="/images/logo.jpg"
            alt="Bethel Lanka Tours"
            className="h-6 sm:h-7 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm text-fog">
          {NAV_LINKS.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ivory transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-ivory transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="https://www.taxiforyou.lk/"
            target="_blank"
            rel="noopener noreferrer"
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
          {NAV_LINKS.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 px-2 rounded-lg hover:bg-white/5"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 px-2 rounded-lg hover:bg-white/5"
              >
                {link.label}
              </Link>
            )
          )}
          <a
            href="https://www.taxiforyou.lk/"
            target="_blank"
            rel="noopener noreferrer"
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