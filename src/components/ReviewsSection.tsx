"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type ReviewLang = "all" | "en" | "de" | "fr";

type Review = {
  author: string;
  country: string;
  lang: string;
  quote: string;
};

const REVIEWS: Review[] = [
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

const LOOP_REVIEWS = [...REVIEWS, ...REVIEWS];

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card group relative flex w-[235px] sm:w-[265px] aspect-[9/15] shrink-0 flex-col justify-between rounded-md border border-[#DFDAD0] bg-white/85 p-6 backdrop-blur-md shadow-sm transition-all duration-500 ease-out hover:bg-[#111312] hover:border-[#111312] hover:-translate-y-2 hover:shadow-2xl">
      {/* Top Icon + Stars */}
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#9A7A3F]/35 bg-[#9A7A3F]/10 text-[#9A7A3F] transition-colors duration-300 group-hover:border-[#D4AF6A]/45 group-hover:bg-[#D4AF6A]/15 group-hover:text-[#D4AF6A]">
          <Quote className="h-5 w-5" />
        </span>
        <div className="flex items-center gap-0.5 text-[#9A7A3F] transition-colors duration-300 group-hover:text-[#D4AF6A] pt-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-current" />
          ))}
        </div>
      </div>

      {/* Bottom Vertical Editorial Copy */}
      <div className="mt-auto">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] mb-2 text-[#9A7A3F] transition-colors duration-300 group-hover:text-[#D4AF6A]">
          {review.country} &middot; {review.lang}
        </p>
        <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium leading-tight text-[#111312] transition-colors duration-300 group-hover:text-white">
          {review.author}
        </h3>
        <p className="mt-3 text-xs leading-relaxed text-[#4F5654] transition-colors duration-300 group-hover:text-white/75 line-clamp-6">
          &ldquo;{review.quote}&rdquo;
        </p>
        <div className="mt-5 pt-4 border-t border-[#E4DDD0] transition-colors duration-300 group-hover:border-white/15 flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] text-[#111312] group-hover:text-white">
          <span>Verified Tripadvisor</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    </article>
  );
}

export default function ReviewsSection() {
  const [filter, setFilter] = useState<ReviewLang>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTween = useRef<gsap.core.Tween | null>(null);

  const visible =
    filter === "all" ? REVIEWS : REVIEWS.filter((r) => r.lang === filter);

  useEffect(() => {
    marqueeTween.current?.kill();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reviews-head",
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

      if (filter === "all" && trackRef.current) {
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
  }, [filter]);

  const pauseMarquee = () => marqueeTween.current?.pause();
  const resumeMarquee = () => marqueeTween.current?.play();

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-28 bg-[#FAF9F6]"
    >
      {/* Background Image + Exact ServicesSection Airy Light Scrim */}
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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="reviews-head text-[11px] uppercase tracking-[0.28em] text-[#9A7A3F] font-semibold mb-3">
              Guest Stories
            </p>
            <span className="reviews-head mb-4 block h-px w-12 bg-[#9A7A3F]" />
            <h2 className="reviews-head font-serif text-4xl sm:text-5xl font-medium text-[#111312]">
              Verified Tripadvisor Reviews
            </h2>
            <p className="reviews-head text-sm sm:text-base text-[#4A5250] mt-3 leading-relaxed">
              Real experiences shared by travelers from Italy, India, Germany,
              France, and beyond.
            </p>
          </div>

          <div className="reviews-head flex flex-wrap items-center gap-6">
            {(["all", "en", "de", "fr"] as ReviewLang[]).map((code) => {
              const active = filter === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setFilter(code)}
                  className={`relative pb-2 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? "font-semibold text-[#111312]"
                      : "font-medium text-[#4A5250] hover:text-[#111312]"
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
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#9A7A3F] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Auto-Scrolling Track for "All", Clean Row for Filtered Languages */}
      {filter === "all" ? (
        <div
          className="relative z-10 w-full overflow-hidden"
          onMouseEnter={pauseMarquee}
          onMouseLeave={resumeMarquee}
        >
          <div
            ref={trackRef}
            className="flex w-max gap-5 sm:gap-6 px-5 sm:px-8 will-change-transform"
          >
            {LOOP_REVIEWS.map((review, idx) => (
              <ReviewCard key={`${review.author}-${idx}`} review={review} />
            ))}
          </div>
        </div>
      ) : (
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 flex flex-wrap gap-5 sm:gap-6">
          {visible.map((review) => (
            <ReviewCard key={review.author} review={review} />
          ))}
        </div>
      )}
    </section>
  );
}