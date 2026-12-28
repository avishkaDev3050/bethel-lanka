import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageCircle, XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import { TOURS } from "@/data/tours";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return TOURS.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = TOURS.find((t) => t.slug === slug);
  if (!tour) return { title: "Tour Not Found | Bethel Lanka Tours" };

  return {
    title: `${tour.name} (${tour.duration}) | Bethel Lanka Tours`,
    description: `${tour.summary} ${tour.priceLabel}. Route: ${tour.route}.`,
    openGraph: {
      title: `${tour.name} — ${tour.duration}`,
      description: tour.summary,
      images: [tour.img],
    },
  };
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const tour = TOURS.find((t) => t.slug === slug);
  if (!tour) notFound();

  const waMessage = encodeURIComponent(
    `[BETHEL LANKA] Hi Rasika! I'd like to inquire about "${tour.name}" (${tour.code}, ${tour.duration}, ${tour.priceLabel}).`
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.name,
    description: tour.summary,
    touristType: tour.group,
    offers: {
      "@type": "Offer",
      price: tour.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <main className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Tour Hero Banner */}
      <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden pt-24 pb-10 px-5 sm:px-8 lg:px-14">
        <img
          src={tour.img}
          alt={tour.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,15,14,0.5) 0%, rgba(10,15,14,0.3) 40%, rgba(10,15,14,0.95) 95%, #0A0F0E 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 text-xs text-fog hover:text-gold transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Tours</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-full bg-gold text-obsidian text-[11px] font-semibold px-3 py-1">
              {tour.code}
            </span>
            <span className="rounded-full bg-obsidian/70 border border-white/15 text-ivory text-[11px] px-3 py-1">
              {tour.duration}
            </span>
            <span className="rounded-full bg-emerald-mist/15 border border-emerald-mist/35 text-emerald-mist text-[11px] px-3 py-1">
              {tour.group} &middot; {tour.guide}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-ivory">
            {tour.name}
          </h1>
        </div>
      </section>

      {/* Tour Details */}
      <section className="py-12 px-5 sm:px-8 lg:px-14 pb-24">
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ivory mb-2">
                Overview
              </h2>
              <p className="text-sm sm:text-base text-fog leading-relaxed">
                {tour.summary}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-1.5">
                Route
              </p>
              <p className="text-sm text-ivory leading-relaxed">{tour.route}</p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-ivory mb-4">
                Itinerary Highlights
              </h2>
              <ul className="space-y-3">
                {tour.highlights.map((item) => (
                  <li
                    key={item}
                    className="glass-card rounded-2xl p-4 text-sm text-ivory/90 flex items-start gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-5 border-emerald-mist/25">
                <div className="flex items-center gap-2 text-emerald-mist text-sm font-semibold mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Included</span>
                </div>
                <p className="text-xs text-fog leading-relaxed">
                  Private A/C vehicle, English-speaking chauffeur guide,
                  breakfast &amp; dinner on multi-day packages, bottled water,
                  and Kandy–Ella 2nd-class reserved train tickets where applicable.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-2 text-ivory text-sm font-semibold mb-2">
                  <XCircle className="w-4 h-4 text-fog" />
                  <span>Not Included</span>
                </div>
                <p className="text-xs text-fog leading-relaxed">
                  International flights, travel insurance, personal expenses,
                  site entrance fees (~USD 140 on shorter cultural loops), and
                  seasonal supplements (Dec 24 &amp; 31).
                </p>
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 glass-card rounded-3xl p-6 border-gold/30">
            <p className="text-[11px] uppercase tracking-[0.2em] text-fog">
              Starting From
            </p>
            <p className="font-serif text-4xl font-semibold text-gold mt-1">
              {tour.priceLabel}
            </p>
            {tour.priceNote && (
              <p className="text-[11px] text-gold/90 bg-gold/10 border border-gold/25 rounded-xl p-2.5 mt-3">
                {tour.priceNote}
              </p>
            )}

            <div className="mt-5 pt-5 border-t border-moss-border space-y-2 text-xs text-fog">
              <p>
                <span className="text-ivory font-medium">Duration:</span>{" "}
                {tour.duration}
              </p>
              <p>
                <span className="text-ivory font-medium">Style:</span>{" "}
                {tour.group}
              </p>
              <p>
                <span className="text-ivory font-medium">Guidance:</span>{" "}
                {tour.guide}
              </p>
            </div>

            <a
              href={`https://wa.me/94717156616?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-light text-obsidian font-semibold text-sm py-3 px-4 transition-all gold-glow"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>
            <Link
              href="https://www.taxiforyou.lk/"
              className="mt-2.5 w-full inline-flex items-center justify-center rounded-full border border-moss-border hover:border-emerald-mist/50 text-xs text-ivory/90 py-2.5 px-4 transition-all"
            >
              Need an Airport Transfer?
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}