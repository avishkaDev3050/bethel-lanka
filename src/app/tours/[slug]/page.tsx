import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  MessageCircle,
  XCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
    <main className="min-h-screen bg-[#FAF9F6] text-[#111312]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Tour Hero Banner — Crisp Visible Photo */}
      <section className="relative h-[68vh] min-h-[460px] flex items-end overflow-hidden pt-28 pb-14 px-5 sm:px-8 lg:px-14">
        <img
          src={tour.img}
          alt={tour.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,13,12,0.5) 0%, rgba(11,13,12,0.12) 42%, rgba(11,13,12,0.72) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/85 hover:text-[#D4AF6A] font-medium transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Tours</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="rounded-sm bg-[#D4AF6A] text-[#111312] text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1">
              {tour.code}
            </span>
            <span className="rounded-sm border border-white/40 bg-black/30 backdrop-blur-xs text-white text-[10px] font-medium uppercase tracking-[0.18em] px-3 py-1">
              {tour.duration}
            </span>
            <span className="rounded-sm border border-[#2DD4A0]/50 bg-black/30 backdrop-blur-xs text-[#2DD4A0] text-[10px] font-medium uppercase tracking-[0.18em] px-3 py-1">
              {tour.group} &middot; {tour.guide}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.04] text-white drop-shadow-sm">
            {tour.name}
          </h1>
          <span className="mt-4 block h-[1.5px] w-16 bg-[#D4AF6A]" />
        </div>
      </section>

      {/* Clean Light Tour Details */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-14 pb-24">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A7A3F] font-semibold mb-3">
                Journey Overview
              </p>
              <p className="text-sm sm:text-base text-[#4A5250] leading-8">
                {tour.summary}
              </p>
            </div>

            {/* Route Band */}
            <div className="rounded-sm border border-[#E4DDD0] bg-white p-6">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#9A7A3F] font-semibold mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>Route Overview</span>
              </div>
              <p className="text-sm text-[#111312] leading-7">{tour.route}</p>
            </div>

            {/* Numbered Itinerary Highlights */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A7A3F] font-semibold mb-2">
                Day by Day
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#111312] mb-6">
                Itinerary Highlights
              </h2>
              <ul className="space-y-3">
                {tour.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="group rounded-sm border border-[#E4DDD0] bg-white p-5 flex items-start gap-4 transition-all duration-300 hover:bg-[#111312] hover:border-[#111312]"
                  >
                    <span className="font-serif text-xl text-[#9A7A3F] leading-none shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-[#D4AF6A]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-[#4F5654] leading-relaxed transition-colors duration-300 group-hover:text-white/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Included / Not Included */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-sm border border-[#E4DDD0] bg-white p-6">
                <div className="flex items-center gap-2 text-[#0E7C86] text-xs font-semibold uppercase tracking-[0.16em] mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Included</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4F5654] leading-7">
                  Private A/C vehicle, English-speaking chauffeur guide,
                  breakfast &amp; dinner on multi-day packages, bottled water,
                  and Kandy–Ella 2nd-class reserved train tickets where
                  applicable.
                </p>
              </div>

              <div className="rounded-sm border border-[#E4DDD0] bg-white p-6">
                <div className="flex items-center gap-2 text-[#111312] text-xs font-semibold uppercase tracking-[0.16em] mb-3">
                  <XCircle className="w-4 h-4 text-[#7A817E]" />
                  <span>Not Included</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4F5654] leading-7">
                  International flights, travel insurance, personal expenses,
                  site entrance fees (~USD 140 on shorter cultural loops), and
                  seasonal supplements (Dec 24 &amp; 31).
                </p>
              </div>
            </div>
          </div>

          {/* Right Sticky Booking Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-sm border border-[#DFDAD0] bg-white p-7 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6B7370]">
              Starting From
            </p>
            <p className="font-serif text-4xl sm:text-5xl font-medium text-[#9A7A3F] mt-1">
              {tour.priceLabel}
            </p>

            {tour.priceNote && (
              <p className="text-[11px] text-[#7A5E2B] bg-[#9A7A3F]/10 border border-[#9A7A3F]/25 rounded-sm p-3 mt-4 leading-relaxed">
                {tour.priceNote}
              </p>
            )}

            <div className="mt-6 pt-5 border-t border-[#E4DDD0] space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6B7370] uppercase tracking-[0.12em]">
                  Duration
                </span>
                <span className="text-[#111312] font-semibold">
                  {tour.duration}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6B7370] uppercase tracking-[0.12em]">
                  Style
                </span>
                <span className="text-[#111312] font-semibold">
                  {tour.group}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6B7370] uppercase tracking-[0.12em]">
                  Guidance
                </span>
                <span className="text-[#111312] font-semibold">
                  {tour.guide}
                </span>
              </div>
            </div>

            <a
              href={`https://wa.me/94717156616?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#111312] hover:bg-[#9A7A3F] text-white font-bold uppercase tracking-[0.14em] text-xs py-3.5 px-5 transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>

            <p className="mt-4 text-center text-[11px] text-[#6B7370]">
              Direct response from Rasika in Kandy
            </p>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}