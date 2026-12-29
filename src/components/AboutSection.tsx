"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CarFront,
  CircleDollarSign,
  Languages,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { icon: MapPin, label: "Rooted in Kandy" },
  { icon: Languages, label: "8+ Guide Languages" },
  { icon: CircleDollarSign, label: "Transparent Pricing" },
  { icon: Sparkles, label: "Flexible Itineraries" },
  { icon: MessageCircle, label: "24/7 WhatsApp Support" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 24, opacity: 0 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#F6F4EF] text-[#1E2523] py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-14 overflow-hidden border-t border-[#E3DFD6]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6 space-y-6">
          <div className="about-reveal space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9A7A3F] font-semibold">
              Ayubowan &middot; Welcome
            </p>
            <span className="block h-px w-12 bg-[#9A7A3F]" />
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#18201E]">
              Warm Sri Lankan Hospitality, Crafted Around You
            </h2>
          </div>

          <p className="about-reveal text-sm sm:text-base leading-relaxed text-[#4D5653] max-w-xl">
            From our family home at Hanthana Place in Kandy, Bethel Lanka Tours
            designs private and small-group journeys across Sri Lanka. Every
            route is built with clear pricing, handpicked hotels, and caring
            local guidance from arrival to departure.
          </p>

          {/* Highlights 3x2 Grid */}
          <div className="about-reveal grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-sm border border-[#DFDBD1] bg-[#ECE9E1]/80 px-4 py-3 transition-colors duration-300 hover:border-[#9A7A3F]/60 hover:bg-white"
              >
                <Icon className="h-4 w-4 text-[#9A7A3F] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-[#2A322F]">
                  {label}
                </span>
              </div>
            ))}

            <div className="flex items-center gap-3 rounded-sm border border-[#DFDBD1] bg-[#ECE9E1]/80 px-4 py-3 transition-colors duration-300 hover:border-[#9A7A3F]/60 hover:bg-white">
              <CarFront className="h-4 w-4 text-[#9A7A3F] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[#2A322F]">
                Private Fleet Transfers
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="about-reveal flex flex-wrap items-center gap-4 pt-3">
            <Link
              href="/tours"
              className="inline-flex items-center justify-center rounded-sm bg-[#1E2523] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold text-[#F6F4EF] transition-colors duration-300 hover:bg-[#9A7A3F] hover:text-white"
            >
              Explore Our Tours
            </Link>
            <Link
              href="/homestay"
              className="inline-flex items-center justify-center rounded-sm border border-[#CFCAC0] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold text-[#2A322F] transition-colors duration-300 hover:border-[#9A7A3F] hover:text-[#9A7A3F]"
            >
              Visit Bethel Homestay
            </Link>
          </div>
        </div>

        {/* Right: Image Frame */}
        <div className="lg:col-span-6 about-reveal">
          <div className="relative mx-auto max-w-md lg:max-w-none overflow-hidden rounded-sm border border-[#DCD7CC] shadow-lg">
            <img
              src="/images/about-welcome.jpg"
              alt="Ceylon tea service overlooking the misty hills of Kandy"
              className="w-full h-[380px] sm:h-[460px] lg:h-[520px] object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/85 font-semibold">
                Hanthana Place &middot; Kandy
              </p>
              <p className="font-serif text-xl sm:text-2xl text-white">
                Where Guests Arrive as Strangers &amp; Leave as Family
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}