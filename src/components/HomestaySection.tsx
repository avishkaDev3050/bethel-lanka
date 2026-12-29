import Link from "next/link";

export default function HomestaySection() {
  return (
    <section
      id="homestay"
      className="editorial-section py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-moss border-t border-moss-border/70"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <div className="relative rounded-md overflow-hidden border border-moss-border shadow-xl">
            <img
              src="/images/kandy.jpg"
              alt="Evening view of Kandy Lake and misty hills near Bethel Homestay"
              className="w-full h-80 sm:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-xs uppercase tracking-[0.2em] text-white/80 font-semibold">
                Rooted in Kandy
              </p>
              <p className="font-serif text-2xl text-white">
                Bethel Homestay &middot; Hanthana Place
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold mb-3">
            Your Hosts
          </p>
          <span className="mb-4 block h-px w-12 bg-gold" />
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory leading-tight">
            Arrive as a Visitor, Depart Feeling Like Family
          </h2>
          <p className="text-sm sm:text-base text-fog mt-4 leading-relaxed">
            Personally overseen in Kandy by{" "}
            <strong className="text-ivory font-medium">Rasika</strong>,{" "}
            <strong className="text-ivory font-medium">Dilini</strong>, and our
            trusted drivers including{" "}
            <strong className="text-ivory font-medium">Sajith</strong>. Enjoy
            clean, welcoming rooms at Bethel Homestay with authentic Sri Lankan
            meals—and the same care on every mile of your journey.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div className="glass-card rounded-md p-4">
              <p className="text-gold font-semibold mb-1">Partner Hotels</p>
              <p className="text-fog leading-relaxed">
                Sigiriyana by Thilanka &middot; Hotel Topaz &middot; 88th Ella
                &middot; Pegasus Reef &middot; Horathapola Estate &middot;
                Mahoora Camp
              </p>
            </div>
            <div className="glass-card rounded-md p-4">
              <p className="text-emerald-mist font-semibold mb-1">
                Kandy Office
              </p>
              <p className="text-fog leading-relaxed">
                No. 37, Gamunu Mawatha, Hanthana Place, Kandy, Sri Lanka
              </p>
              <p className="text-ivory mt-1">
                +94 71 715 6616 &middot; +94 76 112 2133
              </p>
            </div>
          </div>

          <Link
            href="/homestay"
            className="mt-6 inline-flex items-center rounded-sm border border-gold/45 hover:bg-gold hover:text-obsidian text-gold text-xs font-semibold px-5 py-2.5 transition-all"
          >
            Explore Bethel Homestay &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
