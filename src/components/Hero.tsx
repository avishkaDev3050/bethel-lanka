"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight } from "lucide-react";

const SLIDE_DURATION = 6.5;

const HERO_SLIDES = [
  {
    img: "/images/sigiriya.jpg",
    title: "Where Dreams Take Flight",
    subtitle: "Your Home, Your Journey, Your Hospitality Haven",
    location: "Sigiriya, Sri Lanka",
    description:
      "An ancient rock fortress rising above misty emerald forests, royal gardens, and sweeping Cultural Triangle views.",
  },
  {
    img: "/images/ella.jpg",
    title: "Misty Peaks & Tea Trails",
    subtitle: "Scenic Rail Journeys Through the Highlands",
    location: "Ella, Sri Lanka",
    description:
      "Lush emerald tea plantations, rolling mountain valleys, and the iconic Nine Arches Bridge in the cool central hills.",
  },
  {
    img: "/images/udawalawe.jpg",
    title: "Untamed Island Beauty",
    subtitle: "Private Wildlife Safaris at Golden Hour",
    location: "Udawalawe, Sri Lanka",
    description:
      "Close, respectful encounters with wild Sri Lankan elephants along sunlit lakeshores and open savannah plains.",
  },
  {
    img: "/images/galle.jpg",
    title: "Sunlit Shores & Heritage",
    subtitle: "Coastal Serenity Along the Southern Rim",
    location: "Galle, Sri Lanka",
    description:
      "Historic ramparts, lantern-lit colonial streets, and calm turquoise waters stretching along the Indian Ocean.",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const copyRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const scrollBarRef = useRef<HTMLSpanElement>(null);
  const timerTween = useRef<gsap.core.Tween | null>(null);

  const goToSlide = useCallback((nextIndex: number) => {
    const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
    setActiveIndex(normalized);
  }, []);

  useEffect(() => {
    // Smooth crossfade + subtle zoom-settle
    imgRefs.current.forEach((img, i) => {
      if (!img) return;
      if (i === activeIndex) {
        gsap.set(img, { zIndex: 2, scale: 1.09 });
        gsap.to(img, {
          opacity: 1,
          scale: 1.01,
          duration: 1.35,
          ease: "power3.out",
        });
      } else {
        gsap.set(img, { zIndex: 1 });
        gsap.to(img, {
          opacity: 0,
          duration: 1.05,
          ease: "power2.inOut",
        });
      }
    });

    // Clean fade/lift on centered headline & bottom-left caption
    const targets: Element[] = [];
    if (copyRef.current) {
      targets.push(...Array.from(copyRef.current.querySelectorAll(".hero-fade")));
    }
    if (captionRef.current) {
      targets.push(captionRef.current);
    }

    if (targets.length) {
      gsap.fromTo(
        targets,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );
    }

    // Auto-advance & vertical progress indicator
    timerTween.current?.kill();
    if (scrollBarRef.current) {
      timerTween.current = gsap.fromTo(
        scrollBarRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          duration: SLIDE_DURATION,
          ease: "none",
          onComplete: () => {
            setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
          },
        }
      );
    }

    return () => {
      timerTween.current?.kill();
    };
  }, [activeIndex]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[620px] w-full overflow-hidden bg-[#10332C]"
    >
      {/* Full-Bleed Layered Background Images */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.img}
            ref={(el) => {
              imgRefs.current[idx] = el;
            }}
            src={slide.img}
            alt={slide.location}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 will-change-transform brightness-105"
          />
        ))}

        {/* Light natural scrim — keeps photography bright & vibrant */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.03) 45%, rgba(0,0,0,0.34) 100%)",
          }}
        />
      </div>

      {/* Centered Minimal Headline */}
      <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 text-center">
        <div ref={copyRef} className="max-w-4xl">
          <h1 className="hero-fade font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.3)]">
            {current.title}
          </h1>
          <p className="hero-fade mt-3 text-sm sm:text-lg md:text-xl font-light tracking-[0.02em] text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)]">
            {current.subtitle}
          </p>
          <div className="hero-fade mx-auto mt-5 h-px w-28 bg-white/80" />
        </div>
      </div>

      {/* Right-Edge Vertical SCROLL Rail */}
      <a
        href="#about"
        aria-label="Scroll down"
        className="hidden md:flex absolute right-7 lg:right-10 top-28 z-20 flex-col items-center gap-4 text-white/90 hover:text-white transition-colors"
      >
        <span className="text-[10px] font-medium tracking-[0.28em] [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <span className="relative h-20 w-[1.5px] bg-white/30 overflow-hidden">
          <span
            ref={scrollBarRef}
            className="block h-full w-full bg-white origin-top"
          />
        </span>
      </a>

      {/* Right-Edge Stacked Prev / Next Arrows */}
      <div className="hidden sm:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 flex-col gap-3">
        <button
          type="button"
          onClick={() => goToSlide(activeIndex - 1)}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/30 border border-white/30 text-white hover:bg-black/55 hover:border-[#D4AF6A] transition-all backdrop-blur-xs"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => goToSlide(activeIndex + 1)}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/30 border border-white/30 text-white hover:bg-black/55 hover:border-[#D4AF6A] transition-all backdrop-blur-xs"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom Bar: Left Caption + Right Ghost CTA */}
      <div className="absolute bottom-8 sm:bottom-11 left-0 right-0 z-20 px-6 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div ref={captionRef} className="max-w-md text-left">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
              {current.location}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
              {current.description}
            </p>
          </div>

          <Link
            href="/tours"
            className="inline-flex items-center gap-2 self-start sm:self-end border border-white/60 bg-black/15 backdrop-blur-xs px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-white hover:bg-white hover:text-[#10332C] transition-all"
          >
            <span>Explore Tours</span>
            <span aria-hidden="true" className="text-[10px]">
              &#9656;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}