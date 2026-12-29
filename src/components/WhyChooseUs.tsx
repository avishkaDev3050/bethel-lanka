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
    tag: "HOSPITALITY",
    title: "Personal Family Hospitality",
    desc: "Direct care from Rasika, Dilini, and our Kandy team—no impersonal call centers.",
  },
  {
    icon: CarFront,
    tag: "TAXI 4 YOU",
    title: "In-House TAXI 4 YOU Fleet",
    desc: "Our own maintained A/C cars, vans, and trusted drivers for safer, smoother travel.",
  },
  {
    icon: Globe2,
    tag: "GUIDES",
    title: "8+ Languages on Request",
    desc: "English standard, plus German, French, Italian, Spanish, Portuguese, Dutch, Chinese & Russian.",
  },
  {
    icon: ShieldCheck,
    tag: "PRICING",
    title: "Clear, Upfront Pricing",
    desc: "Know exactly what's included—like Kandy–Ella 2nd-class train tickets—and what's paid on site.",
  },
  {
    icon: Sparkles,
    tag: "CUSTOM",
    title: "100% Flexible Itineraries",
    desc: "Customize pace, partner hotels, scenic stops, and upgrades around your travel style.",
  },
  {
    icon: MessageCircle,
    tag: "SUPPORT",
    title: "Fast WhatsApp Support",
    desc: "Reach us directly across your entire trip at +94 71 715 6616 for instant updates.",
  },
];

// Duplicate once for seamless infinite scroll
const LOOP_REASONS = [...REASONS, ...REASONS];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-head",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      if (trackRef.current) {
        marqueeTween.current = gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 32,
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
      id="why-us"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-28 bg-[#FAF9F6] border-t border-[#E5E1D8]"
    >
      {/* Background Image + Airy Light Editorial Scrim (Same as ServicesSection) */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/why-us-beach.jpg"
          alt="Calm twilight beach on the southern coast of Sri Lanka"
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

      {/* Editorial Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 mb-12">
        <div className="max-w-2xl">
          <p className="why-head text-[11px] uppercase tracking-[0.28em] text-[#9A7A3F] font-semibold mb-3">
            Why Travel With Us
          </p>
          <span className="why-head mb-4 block h-px w-12 bg-[#9A7A3F]" />
          <h2 className="why-head font-serif text-4xl sm:text-5xl font-medium text-[#111312]">
            Why Choose Bethel Lanka
          </h2>
          <p className="why-head mt-3 text-sm sm:text-base text-[#4A5250] leading-relaxed">
            Personal Sri Lankan warmth backed by reliable vehicles, transparent
            pricing, and direct local support on every mile.
          </p>
        </div>
      </div>

      {/* Auto-Scrolling Right-to-Left TikTok-Ratio Frosted Glass Cards */}
      <div
        className="relative z-10 w-full overflow-hidden"
        onMouseEnter={pauseMarquee}
        onMouseLeave={resumeMarquee}
      >
        <div
          ref={trackRef}
          className="flex w-max gap-5 sm:gap-6 px-5 sm:px-8 will-change-transform"
        >
          {LOOP_REASONS.map((item, idx) => {
            const Icon = item.icon;
            const num = String((idx % REASONS.length) + 1).padStart(2, "0");

            return (
              <article
                key={`${item.title}-${idx}`}
                className="group relative flex w-[235px] sm:w-[265px] aspect-[9/15] shrink-0 flex-col justify-between rounded-md border border-[#DFDAD0] bg-white/85 p-6 backdrop-blur-md shadow-sm transition-all duration-500 ease-out hover:bg-[#111312] hover:border-[#111312] hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Top Icon + Number */}
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#9A7A3F]/35 bg-[#9A7A3F]/10 text-[#9A7A3F] transition-colors duration-300 group-hover:border-[#D4AF6A]/45 group-hover:bg-[#D4AF6A]/15 group-hover:text-[#D4AF6A]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="font-serif text-xl text-[#A8A196] transition-colors duration-300 group-hover:text-[#D4AF6A]">
                    {num}
                  </span>
                </div>

                {/* Bottom Vertical Editorial Copy */}
                <div className="mt-auto">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] mb-2 text-[#9A7A3F] transition-colors duration-300 group-hover:text-[#D4AF6A]">
                    {item.tag}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium leading-tight text-[#111312] transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#4F5654] transition-colors duration-300 group-hover:text-white/75">
                    {item.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E4DDD0] transition-colors duration-300 group-hover:border-white/15 flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] text-[#111312] group-hover:text-white">
                    <span>Bethel Promise</span>
                    <span className="text-[#9A7A3F] transition-colors duration-300 group-hover:text-[#D4AF6A]">
                      {num}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}