import Link from "next/link";
import { CarFront, Check, CircleDollarSign, Languages, MapPin, MessageCircle, Sparkles } from "lucide-react";

const HIGHLIGHTS = [
  { icon: MapPin, label: "Kandy hospitality" },
  { icon: CarFront, label: "In-house TAXI 4 YOU fleet" },
  { icon: Languages, label: "8+ guide languages" },
  { icon: CircleDollarSign, label: "Transparent pricing" },
  { icon: Sparkles, label: "Flexible itineraries" },
  { icon: MessageCircle, label: "24/7 WhatsApp support" },
];

export default function AboutSection() {
  return (
    <section id="about" className="editorial-section bg-obsidian px-5 py-24 sm:px-8 sm:py-32 lg:px-14">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">A warm welcome from Kandy</p>
        <span className="mx-auto mt-4 block h-px w-12 bg-gold" />
        <h2 className="mx-auto mt-5 max-w-4xl font-serif text-4xl font-medium leading-[1.04] text-ivory sm:text-6xl lg:text-7xl">
          Arrive as a visitor.<br /><em className="text-gold">Depart feeling like family.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-fog sm:text-base">
          Bethel Lanka Tours Pvt Ltd is rooted in Kandy, where Rasika, Dilini, and the team bring a personal touch to every island journey. Alongside Bethel Homestay and our sister transport company, TAXI 4 YOU, we make it easy to explore Sri Lanka at your own pace.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/tours" className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-mist">Discover our tours <span aria-hidden="true">→</span></Link>
          <a href="https://wa.me/94717156616" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-moss-border px-6 py-3 text-sm font-medium text-ivory transition-colors hover:border-emerald-mist hover:text-emerald-mist">Speak with Rasika</a>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 border-y border-moss-border sm:grid-cols-3 lg:grid-cols-6">
        {HIGHLIGHTS.map(({ icon: Icon, label }, index) => (
          <div key={label} className={`flex min-h-28 flex-col items-center justify-center gap-2 px-3 py-5 text-center ${index > 0 ? "border-l border-moss-border" : ""} ${index >= 3 ? "lg:border-l" : ""}`}>
            <Icon className="h-4 w-4 text-gold" strokeWidth={1.7} />
            <span className="max-w-32 text-[11px] font-medium leading-4 text-ivory">{label}</span>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 flex items-center justify-center gap-2 text-xs text-fog"><Check className="h-3.5 w-3.5 text-emerald-mist" /> Locally rooted. Personally arranged.</div>
    </section>
  );
}
