"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tours", href: "/tours" },
  { label: "AI Planner", href: "/ai-planner" },
  { label: "Homestay", href: "/homestay" },
  { label: "Reviews", href: "/reviews" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const hero = document.querySelector("#hero");
    if (!nav) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(nav, { y: -20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.75, ease: "power3.out", clearProps: "opacity,transform",
      });
    }, nav);

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setOverHero(Boolean(hero && y < 72));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      ctx.revert();
    };
  }, []);

  const linkClass = `nav-link text-sm transition-colors ${overHero ? "text-white/90 hover:text-white" : "text-fog hover:text-ivory"}`;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-7 lg:px-10 transition-[padding] duration-300 ${scrolled ? "pt-2" : "pt-8"}`}>
      <div className={`absolute inset-x-0 top-0 hidden h-7 bg-forest text-white transition-all duration-300 lg:block ${scrolled ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}`}>
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-7 text-[10px] tracking-[0.08em] text-white/85 lg:px-10">
          <a href="mailto:info@bethellanka.com" className="transition-colors hover:text-white">info@bethellanka.com</a>
          <div className="flex items-center gap-5">
            <a href="tel:+94717156616" className="inline-flex items-center gap-1.5 transition-colors hover:text-white"><Phone className="h-3 w-3" />+94 71 715 6616</a>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3 w-3" />Kandy, Sri Lanka</span>
          </div>
          <a href="https://wa.me/94717156616" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light"><MessageCircle className="h-3 w-3" />WhatsApp</a>
        </div>
      </div>

      <nav
        ref={navRef}
        className={`nav-luxury mx-auto max-w-7xl rounded-md px-3 sm:px-5 py-2 flex items-center justify-between gap-3 ${overHero ? "nav-over-hero" : "glass-nav"}`}
      >
        <Link href="/" aria-label="Bethel Lanka Tours home" className="inline-flex items-center shrink-0 bg-white px-3 py-1.5">
          <img src="/images/logo.jpg" alt="Bethel Lanka Tours" className="h-7 sm:h-8 w-auto object-contain" />
        </Link>

        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={linkClass}>{link.label}</Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a href="https://wa.me/94717156616" target="_blank" rel="noopener noreferrer" className="rounded-sm bg-gold hover:bg-[#9F7630] text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 transition-colors gold-glow">
            Book Now
          </a>
          <button type="button" onClick={() => setMobileOpen((prev) => !prev)} aria-label="Toggle navigation menu" aria-expanded={mobileOpen} className={`nav-mobile-toggle lg:hidden w-9 h-9 rounded-sm bg-white border border-moss-border flex items-center justify-center text-ivory ${overHero ? "nav-mobile-toggle" : ""}`}>
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden mx-auto max-w-7xl mt-2 glass-nav rounded-md p-4 flex flex-col gap-1 text-sm text-ivory">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-sm hover:bg-sand">{link.label}</Link>
          ))}
          <a href="https://wa.me/94717156616" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-sm bg-gold text-white py-2.5 text-xs font-semibold tracking-wider">Book Now</a>
        </div>
      )}
    </header>
  );
}
