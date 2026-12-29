"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CarFront,
  Globe2,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    icon: HeartHandshake,
    title: "Personal Family Hospitality",
    desc: "Direct care from Rasika, Dilini, and our Kandy team—no impersonal call centers.",
  },
  {
    icon: CarFront,
    title: "In-House TAXI 4 YOU Fleet",
    desc: "Our own maintained A/C cars, vans, and trusted drivers for safer, smoother travel.",
  },
  {
    icon: Globe2,
    title: "8+ Languages on Request",
    desc: "English standard, plus German, French, Italian, Spanish, Portuguese, Dutch, Chinese & Russian.",
  },
  {
    icon: ShieldCheck,
    title: "Clear, Upfront Pricing",
    desc: "Know exactly what's included—like Kandy–Ella 2nd-class train tickets—and what's paid on site.",
  },
  {
    icon: Sparkles,
    title: "100% Flexible Itineraries",
    desc: "Customize pace, partner hotels, scenic stops, and upgrades around your travel style.",
  },
  {
    icon: MessageCircle,
    title: "Fast WhatsApp Support",
    desc: "Reach us directly across your entire trip at +94 71 715 6616 for instant updates.",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="editorial-section py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-sand border-y border-moss-border/70"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold mb-3">
            Why Travel With Us
          </p>
          <span className="mx-auto mb-4 block h-px w-12 bg-gold" />
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            Why Choose Bethel Lanka
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="why-card glass-card rounded-md p-6 flex items-start gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="w-10 h-10 rounded-sm bg-moss border border-moss-border flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-gold" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-fog mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
