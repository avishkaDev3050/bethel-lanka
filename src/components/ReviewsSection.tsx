"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type ReviewLang = "all" | "en" | "de" | "fr";

const REVIEWS = [
  {
    author: "Biagio V",
    country: "Italy",
    lang: "en",
    quote:
      "Mr. Rasika of Bethel Lanka Tours flawlessly organized my two-week tour covering Kandy, Nuwara Eliya, Ella, Yala, and Tangalle. I especially appreciated the warm hospitality and delicious food at Bethel Homestay in Kandy.",
  },
  {
    author: "Sounida S",
    country: "India",
    lang: "en",
    quote:
      "Our entire trip was arranged by Rasika of Bethel Travels and Tours. Our stay at Bethel homestay was the best — delicious authentic Sri Lankan cuisine and squeaky clean rooms. Thanks Rasika and Dilini.",
  },
  {
    author: "Marianne P",
    country: "Germany",
    lang: "de",
    quote:
      "Wir haben über Bethel Lanka Tours die privaten Transfers gebucht und waren rundum zufrieden. Rasika organisierte alles hervorragend, und Fahrer Sajith war stets freundlich, pünktlich und zuverlässig.",
  },
  {
    author: "Anne G",
    country: "France",
    lang: "fr",
    quote:
      "Nous avons adoré passer du temps chez Rasika. La chambre pour 4 était super grande et la vue magnifique. Il nous a trouvé un super chauffeur et des guides pour chaque trek. Je recommande vivement Bethel House.",
  },
  {
    author: "Sanja V",
    country: "International Guest",
    lang: "en",
    quote:
      "Our guide was Rasika, and he was simply great! Exceptional driver, very good English speaker, and extremely knowledgeable about Sri Lanka.",
  },
];

export default function ReviewsSection() {
  const [filter, setFilter] = useState<ReviewLang>("all");
  const sectionRef = useRef<HTMLElement>(null);

  const visible =
    filter === "all" ? REVIEWS : REVIEWS.filter((r) => r.lang === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".review-card",
        { y: 22, opacity: 0 },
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
  }, [filter]);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-[#10332C] text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial Header & Minimal Underline Language Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 pb-6 border-b border-white/15">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF6A] font-semibold mb-3">
              Guest Stories
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.06]">
              Verified Tripadvisor Reviews
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {(["all", "en", "de", "fr"] as ReviewLang[]).map((code) => {
              const active = filter === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setFilter(code)}
                  className={`relative pb-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "font-semibold text-white"
                      : "font-medium text-white/60 hover:text-white"
                  }`}
                >
                  {code === "all"
                    ? "All"
                    : code === "en"
                      ? "English"
                      : code === "de"
                        ? "Deutsch"
                        : "Français"}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF6A] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Equal-Height Sharp Editorial Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {visible.map((review) => (
            <article
              key={review.author}
              className="review-card group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border border-white/15 bg-[#0A221D] p-7 sm:p-8 transition-all duration-400 hover:-translate-y-1 hover:border-[#D4AF6A]/60 hover:shadow-2xl"
            >
              {/* Animated Gold Top Accent Line */}
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-[#D4AF6A] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#D4AF6A]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF6A]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-white/15 group-hover:text-[#D4AF6A]/50 transition-colors" />
                </div>

                <p className="text-sm text-white/85 leading-7">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex items-end justify-between">
                <div>
                  <p className="font-serif text-xl font-medium text-white group-hover:text-[#D4AF6A] transition-colors">
                    {review.author}
                  </p>
                  <p className="text-[11px] text-white/55 mt-0.5">
                    {review.country} &middot; Verified on Tripadvisor
                  </p>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2DD4A0]">
                  {review.lang}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}