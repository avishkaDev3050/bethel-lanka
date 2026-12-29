"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";

const SLIDE_DURATION = 6.5; // seconds

const HERO_SLIDES = [
  {
    img: "/images/sigiriya.jpg",
    eyebrow: "Private Tours · Cultural Triangle",
    titleTop: "Discover Sri Lanka",
    titleBottom: "Beyond Time",
    caption: "Sigiriya Lion Rock",
  },
  {
    img: "/images/ella.jpg",
    eyebrow: "Hill Country · Scenic Rail",
    titleTop: "Misty Peaks &",
    titleBottom: "Emerald Trails",
    caption: "Nine Arches · Ella",
  },
  {
    img: "/images/udawalawe.jpg",
    eyebrow: "Wildlife Safaris · Golden Hour",
    titleTop: "Untamed Beauty",
    titleBottom: "Up Close",
    caption: "Udawalawe Safari",
  },
  {
    img: "/images/galle.jpg",
    eyebrow: "Southern Coast · Heritage",
    titleTop: "Sunlit Fortresses",
    titleBottom: "& Calm Bays",
    caption: "Galle Fort",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const progressRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const copyRef = useRef<HTMLDivElement>(null);
  const progressTween = useRef<gsap.core.Tween | null>(null);

  const animateSlideChange = useCallback((nextIndex: number) => {
    const prevImages = imgRefs.current;

    // Crossfade + cinematic zoom settle on background images
    prevImages.forEach((img, i) => {
      if (!img) return;
      if (i === nextIndex) {
        gsap.set(img, { zIndex: 2, scale: 1.12 });
        gsap.to(img, {
          opacity: 1,
          scale: 1.02,
          duration: 1.4,
          ease: "power3.out",
        });
      } else {
        gsap.set(img, { zIndex: 1 });
        gsap.to(img, {
          opacity: 0,
          duration: 1.1,
          ease: "power2.inOut",
        });
      }
    });

    // Subtle clip-mask lift on centered headline copy
    if (copyRef.current) {
      const items = copyRef.current.querySelectorAll(".slide-copy");
      gsap.fromTo(
        items,
        { y: 28, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "clipPath",
        }
      );
    }

    // Animate bottom progress bar for active slide
    progressTween.current?.kill();
    progressRefs.current.forEach((bar, i) => {
      if (!bar) return;
      gsap.set(bar, { scaleX: i < nextIndex ? 1 : 0, transformOrigin: "left center" });
    });

    const activeBar = progressRefs.current[nextIndex];
    if (activeBar) {
      progressTween.current = gsap.fromTo(
        activeBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SLIDE_DURATION,
          ease: "none",
          onComplete: () => {
            setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
          },
        }
      );
    }
  }, []);

  // Initial mount entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-chrome", { y: 18, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, stagger: 0.1,
        ease: "power3.out", delay: 0.2, clearProps: "opacity,transform",
      });
    }, heroRef);

    return () => {
      ctx.revert();
      progressTween.current?.kill();
    };
  }, []);

  // Run GSAP transition whenever activeIndex changes
  useEffect(() => {
    animateSlideChange(activeIndex);
  }, [activeIndex, animateSlideChange]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-28 pb-10 px-5 sm:px-8 lg:px-14"
    >
      {/* Layered Background Images for Smooth GSAP Crossfade */}
      <div className="absolute inset-0 z-0 bg-obsidian">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.img}
            ref={(el) => {
              imgRefs.current[idx] = el;
            }}
            src={slide.img}
            alt={slide.caption}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 will-change-transform"
          />
        ))}

        {/* Radial + vertical vignette so centered typography always pops */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(19,29,25,0.12) 0%, rgba(19,29,25,0.28) 78%, rgba(19,29,25,0.44) 100%)",
          }}
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,51,44,0.38) 0%, rgba(16,51,44,0.04) 38%, rgba(16,51,44,0.72) 94%, #10332C 100%)",
          }}
        />
      </div>

      {/* Top spacer for vertical centering */}
      <div className="relative z-20 h-6" />

      {/* Centered Editorial Headline Block */}
      <div
        ref={copyRef}
        className="relative z-20 mx-auto w-full max-w-5xl text-center flex flex-col items-center"
      >
        <div className="slide-copy inline-flex items-center gap-2.5 rounded-sm bg-forest/55 backdrop-blur-md border border-white/25 px-4 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-mist animate-pulse" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white">
            {current.eyebrow}
          </span>
        </div>

        <h1 className="slide-copy font-serif text-5xl sm:text-7xl lg:text-[6.5rem] font-medium leading-[0.92] tracking-tight text-white">
          <span className="block">{current.titleTop}</span>
          <span className="block italic font-medium text-gold-light mt-1">
            {current.titleBottom}
          </span>
        </h1>

        <div className="hero-chrome flex items-center gap-3 my-6">
          <span className="w-10 h-px bg-gold/40" />
          <span className="text-[10px] uppercase tracking-[0.28em] text-white/75">
            Bethel Lanka &times; TAXI 4 YOU
          </span>
          <span className="w-10 h-px bg-gold/40" />
        </div>

        <p className="hero-chrome text-sm sm:text-base lg:text-lg text-white/85 font-light max-w-xl leading-relaxed">
          Private journeys, scenic hill-country rail, wildlife safaris, and
          chauffeur transfers crafted personally from Kandy.
        </p>

        <div className="hero-chrome mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 rounded-sm bg-gold hover:bg-[#9F7630] text-obsidian font-semibold text-sm px-7 py-3.5 transition-all gold-glow"
          >
            <span>Explore Tours</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/ai-planner"
            className="inline-flex items-center gap-2 rounded-sm bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/35 text-white font-medium text-sm px-7 py-3.5 transition-all"
          >
            <Sparkles className="w-4 h-4 text-emerald-mist" />
            <span>Ask AI Concierge</span>
          </Link>
        </div>
      </div>

      {/* Bottom Centered Slide Progress Selector */}
      <div className="hero-chrome relative z-20 mx-auto w-full max-w-4xl flex flex-col items-center gap-5 pt-10">
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.caption}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group text-left focus:outline-none"
              >
                <div className="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase mb-2">
                  <span className={isActive ? "text-gold-light font-semibold" : "text-white/55 group-hover:text-white/80"}>
                    0{idx + 1}
                  </span>
                  <span className={`truncate ml-2 ${isActive ? "text-white" : "text-white/60 group-hover:text-white/90"}`}>
                    {slide.caption}
                  </span>
                </div>
                <div className="relative h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
                  <span
                    ref={(el) => {
                      progressRefs.current[idx] = el;
                    }}
                    className="block h-full w-full bg-gold origin-left"
                  />
                </div>
              </button>
            );
          })}
        </div>

        <a
          href="#tours"
          aria-label="Scroll to tours"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/70 hover:text-white transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
