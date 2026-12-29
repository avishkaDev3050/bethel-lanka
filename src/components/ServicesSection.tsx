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
    tag: "TAXI 4 YOU",
    title: "Airport Transfers & Private Taxi",
    desc: "Private airport pickups, chauffeur hire, and comfortable travel across the island with our sister fleet.",
    href: "https://www.taxiforyou.lk/",
    external: true,
    accent: "emerald",
  },
  {
    icon: Landmark,
    tag: "HERITAGE",
    title: "Cultural & Heritage Tours",
    desc: "Explore UNESCO sites including Sigiriya, Dambulla, Anuradhapura, Polonnaruwa, and Kandy's Temple of the Tooth.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
  {
    icon: Mountain,
    tag: "HIGHLANDS",
    title: "Hill Country & Scenic Rail",
    desc: "Mist-covered tea plantations in Nuwara Eliya, Ramboda Falls, and the iconic Kandy–Ella train journey.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
  {
    icon: Binoculars,
    tag: "WILDLIFE",
    title: "Wildlife Safaris",
    desc: "Private jeep safaris across Udawalawe, Yala, Wilpattu, and Gal Oya boat safaris with experienced trackers.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
  {
    icon: Waves,
    tag: "COASTLINE",
    title: "Beach Escapes",
    desc: "Unwind along Weligama, Mirissa, Bentota, Kalutara, or historic Galle Fort at the end of your island loop.",
    href: "/tours",
    external: false,
    accent: "gold",
  },
];

// Duplicate array once for a seamless infinite right-to-left loop
const LOOP_SERVICES = [...SERVICES, ...SERVICES];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth header reveal
      gsap.fromTo(
        ".services-head",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      // Infinite seamless right-to-left marquee
      if (trackRef.current) {
        marqueeTween.current = gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => {
      marqueeTween.current?.kill();
      ctx.revert();
    };
  }, []);

  const pauseMarquee = () => marqueeTween.current?.pause();
  const resumeMarquee = () => marqueeTween.current?.play();

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-28 bg-[#FAF9F6]"
    >
      {/* Background Image + Airy Light Editorial Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/ella.jpg"
          alt="Misty Sri Lanka highlands background"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(250,249,246,0.86) 0%, rgba(250,249,246,0.72) 50%, rgba(250,249,246,0.92) 100%)",
          }}
        />
      </div>

      {/* Section Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 mb-12">
        <div className="max-w-2xl">
          <p className="services-head text-[11px] uppercase tracking-[0.28em] text-[#9A7A3F] font-semibold mb-3">
            Travel, thoughtfully arranged
          </p>
          <span className="services-head mb-4 block h-px w-12 bg-[#9A7A3F]" />
          <h2 className="services-head font-serif text-4xl sm:text-5xl font-medium text-[#111312]">
            The island, your way
          </h2>
          <p className="services-head text-sm sm:text-base text-[#4A5250] mt-3 leading-relaxed">
            From your first airport greeting to your final coastal sunset, bring
            every part of your Sri Lankan journey together with one Kandy-based
            team.
          </p>
        </div>
      </div>

      {/* Auto-Scrolling Right-to-Left TikTok-Ratio Card Track */}
      <div
        className="relative z-10 w-full overflow-hidden"
        onMouseEnter={pauseMarquee}
        onMouseLeave={resumeMarquee}
      >
        <div
          ref={trackRef}
          className="flex w-max gap-5 sm:gap-6 px-5 sm:px-8 will-change-transform"
        >
          {LOOP_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            const isEmerald = service.accent === "emerald";

            const card = (
              <article className="group relative flex w-[235px] sm:w-[265px] aspect-[9/15] shrink-0 flex-col justify-between rounded-md border border-[#DFDAD0] bg-white/85 p-6 backdrop-blur-md shadow-sm transition-all duration-500 ease-out hover:bg-[#111312] hover:border-[#111312] hover:-translate-y-2 hover:shadow-2xl">
                {/* Top Icon + Arrow */}
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-sm border transition-colors duration-300 ${
                      isEmerald
                        ? "border-[#0E7C86]/30 bg-[#0E7C86]/10 text-[#0E7C86] group-hover:border-[#2DD4A0]/45 group-hover:bg-[#2DD4A0]/15 group-hover:text-[#2DD4A0]"
                        : "border-[#9A7A3F]/35 bg-[#9A7A3F]/10 text-[#9A7A3F] group-hover:border-[#D4AF6A]/45 group-hover:bg-[#D4AF6A]/15 group-hover:text-[#D4AF6A]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#5A6260] transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                {/* Bottom Vertical Editorial Copy */}
                <div className="mt-auto">
                  <p
                    className={`text-[10px] font-semibold uppercase tracking-[0.22em] mb-2 transition-colors duration-300 ${
                      isEmerald
                        ? "text-[#0E7C86] group-hover:text-[#2DD4A0]"
                        : "text-[#9A7A3F] group-hover:text-[#D4AF6A]"
                    }`}
                  >
                    {service.tag}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium leading-tight text-[#111312] transition-colors duration-300 group-hover:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#4F5654] transition-colors duration-300 group-hover:text-white/75">
                    {service.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E4DDD0] transition-colors duration-300 group-hover:border-white/15 flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] text-[#111312] group-hover:text-white">
                    <span>{isEmerald ? "Visit taxiforyou.lk" : "Explore Tours"}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </div>
                </div>
              </article>
            );

            return service.external ? (
              <a
                key={`${service.title}-${idx}`}
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {card}
              </a>
            ) : (
              <Link
                key={`${service.title}-${idx}`}
                href={service.href}
                className="block"
              >
                {card}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}