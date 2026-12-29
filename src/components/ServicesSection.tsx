"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Binoculars,
  Landmark,
  Mountain,
  PlaneLanding,
  Waves,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: PlaneLanding,
    title: "Airport Transfers & Private Taxi",
    desc: "Private airport pickups, chauffeur hire, and comfortable travel across the island with our sister fleet.",
    href: "https://www.taxiforyou.lk/",
    external: true,
    accent: "emerald",
  },
  {
    icon: Landmark,
    title: "Cultural & Heritage Tours",
    desc: "Explore UNESCO sites including Sigiriya, Dambulla, Anuradhapura, Polonnaruwa, and Kandy's Temple of the Tooth.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
  {
    icon: Mountain,
    title: "Hill Country & Scenic Rail",
    desc: "Mist-covered tea plantations in Nuwara Eliya, Ramboda Falls, and the iconic Kandy–Ella train journey.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
  {
    icon: Binoculars,
    title: "Wildlife Safaris",
    desc: "Private jeep safaris across Udawalawe, Yala, Wilpattu, and Gal Oya boat safaris with experienced trackers.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
  {
    icon: Waves,
    title: "Beach Escapes",
    desc: "Unwind along Weligama, Mirissa, Bentota, Kalutara, or historic Galle Fort at the end of your island loop.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { y: 24, opacity: 0 },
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
      id="services"
      ref={sectionRef}
      className="editorial-section py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-moss"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold mb-3">
            Travel, thoughtfully arranged
          </p>
          <span className="mb-4 block h-px w-12 bg-gold" />
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
            The island, your way
          </h2>
          <p className="text-sm sm:text-base text-fog mt-3 leading-relaxed">
            From your first airport greeting to your final coastal sunset, bring every part of your Sri Lankan journey together with one Kandy-based team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            const isEmerald = service.accent === "emerald";
            const inner = (
              <div className="service-card glass-card rounded-md p-6 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-lg group">
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`w-11 h-11 rounded-sm flex items-center justify-center border ${
                      isEmerald
                        ? "bg-emerald-mist/10 border-emerald-mist/30 text-emerald-mist"
                        : "bg-gold/10 border-gold/30 text-gold"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-fog group-hover:text-ivory transition-colors" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-ivory">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-fog mt-2.5 leading-relaxed flex-1">
                  {service.desc}
                </p>
                {isEmerald && (
                  <p className="text-[11px] font-medium text-emerald-mist mt-4">
                    Powered by TAXI 4 YOU &rarr;
                  </p>
                )}
              </div>
            );

            return service.external ? (
              <a
                key={service.title}
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {inner}
              </a>
            ) : (
              <Link key={service.title} href={service.href} className="block h-full">
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
