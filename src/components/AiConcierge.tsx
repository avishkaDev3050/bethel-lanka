"use client";

import { useState } from "react";
import { MessageCircle, Send, Sparkles } from "lucide-react";

type Lang = "en" | "de" | "fr";

type Message = {
  role: "assistant" | "user";
  text: string;
};

const KB: Record<
  Lang,
  {
    welcome: string;
    tickets: string;
    train: string;
    hotels: string;
    transfer: string;
    lang: string;
    fallback: string;
    placeholder: string;
    chips: { label: string; query: string }[];
  }
> = {
  en: {
    welcome:
      "Ayubowan! Ask me about Bethel Lanka tours, entrance tickets, the Kandy–Ella train, partner hotels, or TAXI 4 YOU transfers.",
    tickets:
      "Site entrance fees are excluded from package prices. On shorter cultural routes they average about USD 140 per person and are paid directly at sites.",
    train:
      "Second-class reserved tickets for the scenic Kandy–Ella train are included where applicable (subject to availability). First-class upgrades are available at extra cost.",
    hotels:
      "Sample 4-star partner hotels include Sigiriyana by Thilanka (Sigiriya), Hotel Topaz (Kandy), 88th Ella (Ella), and Pegasus Reef (Colombo).",
    transfer:
      "Our sister fleet TAXI 4 YOU (taxiforyou.lk) handles private cars, vans, airport pickups, and chauffeur hire from Kandy.",
    lang: "English is standard. German, Italian, Portuguese, French, Spanish, Chinese, Dutch, and Russian guides are available on request.",
    fallback:
      "I can help with tour packages (3–16 days), tickets, train seats, hotels, languages, or TAXI 4 YOU transfers. For custom dates, message Rasika on WhatsApp (+94 71 715 6616).",
    placeholder: "Ask about tickets, train seats, hotels, or transfers...",
    chips: [
      { label: "Entrance tickets?", query: "Are entrance tickets included?" },
      { label: "Kandy–Ella train?", query: "Is the Kandy-Ella train included?" },
      { label: "Partner hotels?", query: "Which hotels do you use?" },
      { label: "Airport transfer?", query: "Can I book a private airport pickup?" },
    ],
  },
  de: {
    welcome:
      "Willkommen! Fragen Sie mich zu Bethel Lanka Rundreisen, Eintrittskarten, der Zugfahrt Kandy–Ella, Hotels oder TAXI 4 YOU Transfers.",
    tickets:
      "Eintrittsgelder sind nicht im Paketpreis enthalten (ca. USD 140 pro Person auf kürzeren Kulturtouren, direkt vor Ort zahlbar).",
    train:
      "Reservierte Zugtickets der 2. Klasse für Kandy–Ella sind je nach Verfügbarkeit enthalten. Upgrades in die 1. Klasse sind auf Anfrage möglich.",
    hotels:
      "Beispielhotels sind Sigiriyana by Thilanka (Sigiriya), Hotel Topaz (Kandy), 88th Ella und Pegasus Reef (Colombo).",
    transfer:
      "Unser Partner TAXI 4 YOU (taxiforyou.lk) bietet private Flughafentransfers, Autos und Vans ab Kandy.",
    lang: "Englisch ist Standard; Deutsch, Französisch, Italienisch, Spanisch und weitere Sprachen sind auf Anfrage verfügbar.",
    fallback:
      "Ich helfe gern bei Touren, Tickets, Hotels und Transfers. Für individuelle Termine schreiben Sie Rasika direkt per WhatsApp (+94 71 715 6616).",
    placeholder: "Fragen zu Tickets, Zug, Hotels oder Transfers...",
    chips: [
      { label: "Eintritt?", query: "Sind Eintrittsgelder inklusive?" },
      { label: "Zug Kandy–Ella?", query: "Ist der Zug Kandy-Ella inklusive?" },
      { label: "Hotels?", query: "Welche Hotels nutzen Sie?" },
      { label: "Transfer?", query: "Kann ich einen Flughafentransfer buchen?" },
    ],
  },
  fr: {
    welcome:
      "Bienvenue ! Posez vos questions sur les circuits Bethel Lanka, les billets d'entrée, le train Kandy–Ella, les hôtels ou les transferts TAXI 4 YOU.",
    tickets:
      "Les billets d'entrée ne sont pas inclus (environ 140 USD par personne pour les circuits courts, payables directement sur place).",
    train:
      "Les billets réservés en 2e classe pour le train panoramique Kandy–Ella sont inclus selon disponibilité. Surclassement en 1re classe possible.",
    hotels:
      "Exemples d'hôtels partenaires : Sigiriyana by Thilanka (Sigiriya), Hotel Topaz (Kandy), 88th Ella et Pegasus Reef (Colombo).",
    transfer:
      "Notre société sœur TAXI 4 YOU (taxiforyou.lk) assure les transferts aéroport privés et chauffeurs au départ de Kandy.",
    lang: "Anglais inclus en standard ; français, allemand, italien, espagnol et autres langues disponibles sur demande.",
    fallback:
      "Je peux répondre sur nos circuits, hôtels, trains et transferts. Pour un devis personnalisé, contactez Rasika sur WhatsApp (+94 71 715 6616).",
    placeholder: "Posez une question sur nos circuits ou transferts...",
    chips: [
      { label: "Billets d'entrée ?", query: "Les billets sont-ils inclus ?" },
      { label: "Train Kandy–Ella ?", query: "Le train Kandy-Ella est-il inclus ?" },
      { label: "Hôtels ?", query: "Quels hôtels utilisez-vous ?" },
      { label: "Transfert ?", query: "Puis-je réserver un transfert aéroport ?" },
    ],
  },
};

function getReply(query: string, lang: Lang) {
  const q = query.toLowerCase();
  const kb = KB[lang];
  if (
    q.includes("ticket") ||
    q.includes("entrance") ||
    q.includes("fee") ||
    q.includes("eintritt") ||
    q.includes("billet")
  )
    return kb.tickets;
  if (q.includes("train") || q.includes("ella") || q.includes("zug"))
    return kb.train;
  if (q.includes("hotel") || q.includes("stay") || q.includes("hôtel"))
    return kb.hotels;
  if (
    q.includes("taxi") ||
    q.includes("airport") ||
    q.includes("pickup") ||
    q.includes("transfer") ||
    q.includes("flughafen") ||
    q.includes("aéroport")
  )
    return kb.transfer;
  if (
    q.includes("language") ||
    q.includes("german") ||
    q.includes("french") ||
    q.includes("sprache") ||
    q.includes("langue")
  )
    return kb.lang;
  return kb.fallback;
}

export default function AiConcierge() {
  const [lang, setLang] = useState<Lang>("en");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: KB.en.welcome },
  ]);

  const switchLang = (next: Lang) => {
    setLang(next);
    setMessages([{ role: "assistant", text: KB[next].welcome }]);
  };

  const ask = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: clean },
      { role: "assistant", text: getReply(clean, lang) },
    ]);
    setInput("");
  };

  const kb = KB[lang];

  return (
    <section
      id="ai-concierge"
      className="relative overflow-hidden py-24 sm:py-28 px-5 sm:px-8 lg:px-14 bg-[#FAF9F6] text-[#111312] border-t border-[#E5E1D8]"
    >
      {/* Background Image + Airy Light Editorial Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/kandy.jpg"
          alt="Kandy hills backdrop"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(250,249,246,0.88) 0%, rgba(250,249,246,0.78) 50%, rgba(250,249,246,0.94) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#9A7A3F] font-semibold mb-3">
            Instant Travel Help
          </p>
          <span className="mb-4 block h-px w-12 bg-[#9A7A3F]" />
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#111312] leading-[1.08]">
            Ask in <span className="italic text-[#9A7A3F]">Your Language</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4A5250] mt-4 leading-relaxed">
            Get instant answers on tour inclusions, scenic train upgrades, and
            partner stays before handing off smoothly to{" "}
            <strong className="text-[#111312] font-semibold">Rasika</strong> on
            WhatsApp or booking a transfer with{" "}
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0E7C86] hover:underline font-medium"
            >
              TAXI 4 YOU
            </a>
            .
          </p>

          {/* Minimal Underline Language Switcher */}
          <div className="mt-7 flex flex-wrap items-center gap-6 border-b border-[#DCD7CC] pb-3">
            {(["en", "de", "fr"] as Lang[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchLang(code)}
                  className={`relative pb-2 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? "font-semibold text-[#111312]"
                      : "font-medium text-[#6B7370] hover:text-[#111312]"
                  }`}
                >
                  {code === "en"
                    ? "English"
                    : code === "de"
                      ? "Deutsch"
                      : "Français"}
                  <span
                    className={`absolute -bottom-[13px] left-0 right-0 h-[2px] bg-[#9A7A3F] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <a
            href="https://wa.me/94717156616"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-sm border border-[#111312] bg-white/85 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#111312] transition-colors duration-300 hover:bg-[#111312] hover:text-white"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Talk to Rasika on WhatsApp</span>
          </a>
        </div>

        {/* Right Frosted Glass Architectural Chat Panel */}
        <div className="lg:col-span-7 overflow-hidden rounded-sm border border-[#DFDAD0] bg-white/90 backdrop-blur-md shadow-lg">
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#E5E1D8] bg-[#FAF9F6]/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#9A7A3F]/35 bg-[#9A7A3F]/10 text-[#9A7A3F]">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#111312] leading-none">
                  Bethel Lanka Concierge
                </p>
                <p className="text-[11px] text-[#0E7C86] mt-1 inline-flex items-center gap-1.5 font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0E7C86] animate-pulse" />
                  Online &middot; Verified tour info
                </p>
              </div>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A817E]">
              {lang.toUpperCase()}
            </span>
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto p-6 space-y-3.5">
            {messages.map((msg, i) => (
              <div
                key={`${msg.role}-${i}`}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-sm px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#111312] text-white font-medium"
                      : "border border-[#E5E1D8] bg-[#F5F3EE] text-[#1E2523]"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-6 pb-4 flex flex-wrap gap-2">
            {kb.chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => ask(chip.query)}
                className="rounded-sm border border-[#DFDAD0] bg-white hover:bg-[#111312] hover:border-[#111312] hover:text-white text-[11px] text-[#2A322F] px-3 py-1.5 transition-colors duration-300 cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="p-4 border-t border-[#E5E1D8] bg-[#FAF9F6]/80 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={kb.placeholder}
              className="flex-1 bg-white border border-[#DCD7CC] focus:border-[#111312] focus:outline-none rounded-sm px-4 py-2.5 text-sm text-[#111312] placeholder:text-[#8A918E]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex items-center gap-2 rounded-sm bg-[#111312] hover:bg-[#9A7A3F] text-white font-semibold uppercase tracking-[0.12em] text-[11px] px-5 py-3 transition-colors duration-300 shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}