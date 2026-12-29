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
      className="bg-[#10332C] text-white py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-14 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="about-reveal inline-flex items-center gap-2 text-xs text-white/85 mb-4">
            <span className="h-2 w-2 rounded-full bg-[#D4AF6A]" />
            <span className="tracking-[0.04em]">Welcome to Bethel Lanka Tours</span>
          </div>

          <h2 className="about-reveal font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.08] tracking-tight text-white">
            The Home of Warm Sri Lankan Hospitality
          </h2>

          <Link
            href="/tours"
            className="about-reveal mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#D4AF6A] hover:text-[#E5C88B] transition-colors"
          >
            <span>Explore Our Tours</span>
            <span aria-hidden="true" className="text-[10px]">
              &#9656;
            </span>
          </Link>

          <p className="about-reveal mt-7 text-sm leading-7 text-white/85 max-w-xl">
            Paradise—where else do you find golden beaches, ancient citadels,
            misty tea country, rich cuisine, and wild elephants in one tiny
            island? Come, let&apos;s explore Sri Lanka at your own pace.
          </p>

          <ul className="about-reveal mt-5 space-y-3 text-sm leading-6 text-white/80 max-w-xl">
            <li className="flex items-start gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shrink-0" />
              <span>
                Personally hosted from Kandy by Rasika, Dilini, and our trusted
                local team—so you arrive as a visitor and depart feeling like
                family.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shrink-0" />
              <span>
                Paired with our family-run Bethel Homestay and sister fleet,
                TAXI 4 YOU, every stay and mile is coordinated with genuine care.
              </span>
            </li>
          </ul>

          {/* 3x2 Gold Line-Icon Grid */}
          <div className="about-reveal mt-10 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 pt-4">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center group"
              >
                <Icon
                  className="h-9 w-9 text-[#D4AF6A] transition-transform duration-300 group-hover:-translate-y-1"
                  strokeWidth={1.35}
                />
                <div className="mt-3 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shrink-0" />
                  <span className="text-[11px] font-medium leading-tight text-white/90">
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Full-Height Portrait Image */}
        <div className="lg:col-span-6 about-reveal">
          <div className="relative aspect-[4/5] w-full max-w-xl mx-auto lg:ml-auto overflow-hidden rounded-sm border border-white/10 shadow-2xl">
            <img
              src="/images/about-welcome.jpg"
              alt="Ceylon tea welcome overlooking misty Kandy hills"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10332C]/55 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-xs text-white/90">
              <div>
                <p className="font-serif text-xl italic text-white">
                  Ayubowan
                </p>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#E5C88B]">
                  Kandy &middot; Sri Lanka
                </p>
              </div>
              <a
                href="https://wa.me/94717156616"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/45 bg-black/25 backdrop-blur-xs px-3.5 py-1.5 text-[11px] font-medium text-white hover:bg-white hover:text-[#10332C] transition-colors"
              >
                Chat With Rasika
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}