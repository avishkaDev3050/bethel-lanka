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
  if (q.includes("ticket") || q.includes("entrance") || q.includes("fee") || q.includes("eintritt") || q.includes("billet")) return kb.tickets;
  if (q.includes("train") || q.includes("ella") || q.includes("zug")) return kb.train;
  if (q.includes("hotel") || q.includes("stay") || q.includes("hôtel")) return kb.hotels;
  if (q.includes("taxi") || q.includes("airport") || q.includes("pickup") || q.includes("transfer") || q.includes("flughafen") || q.includes("aéroport")) return kb.transfer;
  if (q.includes("language") || q.includes("german") || q.includes("french") || q.includes("sprache") || q.includes("langue")) return kb.lang;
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
      className="py-20 sm:py-24 px-5 sm:px-8 lg:px-14 bg-gradient-to-b from-obsidian via-[#0D1614] to-obsidian border-y border-moss-border/70"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.22em] text-emerald-mist font-semibold mb-2">
            Instant Travel Help
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory leading-tight">
            Ask in Your Language
          </h2>
          <p className="text-sm sm:text-base text-fog mt-4 leading-relaxed">
            Get instant answers on tour inclusions, scenic train upgrades, and
            partner stays before handing off smoothly to{" "}
            <strong className="text-ivory font-medium">Rasika</strong> on
            WhatsApp or booking a transfer with{" "}
            <a
              href="https://www.taxiforyou.lk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-mist hover:underline font-medium"
            >
              TAXI 4 YOU
            </a>
            .
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {(["en", "de", "fr"] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => switchLang(code)}
                className={`rounded-full px-4 py-1.5 text-xs transition-all ${
                  lang === code
                    ? "bg-emerald-mist text-obsidian font-semibold"
                    : "bg-moss border border-moss-border text-fog hover:text-ivory"
                }`}
              >
                {code === "en" ? "English" : code === "de" ? "Deutsch" : "Français"}
              </button>
            ))}
          </div>

          <a
            href="https://wa.me/94717156616"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-gold hover:underline"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Talk to Rasika on WhatsApp &rarr;</span>
          </a>
        </div>

        <div className="lg:col-span-7 glass-card rounded-3xl overflow-hidden border-moss-border">
          <div className="px-5 py-3.5 bg-obsidian/70 border-b border-moss-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-emerald-mist/15 border border-emerald-mist/40 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-emerald-mist" />
              </span>
              <div>
                <p className="text-sm font-medium text-ivory leading-none">
                  Bethel Lanka Concierge
                </p>
                <p className="text-[11px] text-emerald-mist mt-1">
                  Online &middot; Verified tour info
                </p>
              </div>
            </div>
          </div>

          <div className="h-72 overflow-y-auto p-5 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={`${msg.role}-${i}`}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gold text-obsidian font-medium"
                      : "bg-moss border border-moss-border text-ivory/90"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {kb.chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => ask(chip.query)}
                className="rounded-full bg-obsidian hover:bg-moss border border-moss-border text-[11px] text-fog hover:text-ivory px-3 py-1.5 transition-all"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="p-4 border-t border-moss-border bg-obsidian/50 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={kb.placeholder}
              className="flex-1 bg-moss border border-moss-border focus:border-emerald-mist focus:outline-none rounded-full px-4 py-2.5 text-sm text-ivory placeholder:text-fog/70"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-mist hover:opacity-90 text-obsidian font-semibold text-xs px-5 py-2.5 transition-all shrink-0"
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