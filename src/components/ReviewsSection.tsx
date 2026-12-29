"use client";

import { useState } from "react";
import { Star } from "lucide-react";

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

  const visible =
    filter === "all" ? REVIEWS : REVIEWS.filter((r) => r.lang === filter);

  return (
    <section id="reviews" className="editorial-section py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-moss">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold mb-3">
              Guest Stories
            </p>
            <span className="mb-4 block h-px w-12 bg-gold" />
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory">
              Verified Tripadvisor Reviews
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["all", "en", "de", "fr"] as ReviewLang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setFilter(code)}
                className={`rounded-full px-3.5 py-1.5 text-xs transition-all ${
                  filter === code
                    ? "bg-gold text-obsidian font-semibold"
                    : "bg-moss border border-moss-border text-fog hover:text-ivory"
                }`}
              >
                {code === "all"
                  ? "All"
                  : code === "en"
                    ? "English"
                    : code === "de"
                      ? "Deutsch"
                      : "Français"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((review) => (
            <article
              key={review.author}
              className="glass-card rounded-md p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-fog">
                    {review.lang.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-ivory/90 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-moss-border">
                <p className="text-sm font-semibold text-ivory">
                  {review.author}
                </p>
                <p className="text-[11px] text-fog">
                  {review.country} &middot; Verified on Tripadvisor
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
