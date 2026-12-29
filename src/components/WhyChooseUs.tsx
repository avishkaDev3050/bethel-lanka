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
      className="relative overflow-hidden py-24 sm:py-28 bg-[#10332C] text-white border-t border-white/10"
    >
      {/* Beach Background Image + Dark Editorial Scrim */}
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
              "linear-gradient(180deg, rgba(16,51,44,0.82) 0%, rgba(16,51,44,0.58) 50%, rgba(16,51,44,0.88) 100%)",
          }}
        />
      </div>

      {/* Editorial Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 mb-12">
        <div className="max-w-2xl">
          <p className="why-head text-[11px] uppercase tracking-[0.28em] text-[#D4AF6A] font-semibold mb-3">
            Why Travel With Us
          </p>
          <span className="why-head mb-4 block h-px w-12 bg-[#D4AF6A]" />
          <h2 className="why-head font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-white">
            Why Choose Bethel Lanka
          </h2>
          <p className="why-head mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
            Personal Sri Lankan warmth backed by reliable vehicles, transparent
            pricing, and direct local support on every mile.
          </p>
        </div>
      </div>

      {/* TikTok-Ratio Frosted Glass Cards with Pure-White Hover */}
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
                className="group relative flex w-[235px] sm:w-[265px] aspect-[9/15] shrink-0 flex-col justify-between rounded-md border border-white/25 bg-[#10332C]/45 p-6 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.28)] transition-all duration-500 ease-out hover:bg-white hover:border-white hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Top Icon + Number */}
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF6A]/45 bg-[#D4AF6A]/15 text-[#D4AF6A] transition-colors duration-300 group-hover:border-[#B88B3F]/35 group-hover:bg-[#B88B3F]/10 group-hover:text-[#B88B3F]">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="font-serif text-xl text-white/45 transition-colors duration-300 group-hover:text-[#B88B3F]">
                    {num}
                  </span>
                </div>

                {/* Bottom Copy */}
                <div className="mt-auto">
                  <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium leading-tight text-white transition-colors duration-300 group-hover:text-[#10332C]">
                    {item.title}
                  </h3>
                  <span className="mt-3 block h-[1.5px] w-8 bg-[#D4AF6A] transition-all duration-500 group-hover:w-16 group-hover:bg-[#B88B3F]" />
                  <p className="mt-3 text-xs leading-relaxed text-white/85 transition-colors duration-300 group-hover:text-[#5A6662]">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}