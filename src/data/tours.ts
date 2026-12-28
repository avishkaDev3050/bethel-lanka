export type TourCategory = "short" | "classic" | "private";

export type Tour = {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: TourCategory;
  duration: string;
  price: number;
  priceLabel: string;
  priceNote?: string;
  group: string;
  guide: string;
  img: string;
  route: string;
  summary: string;
  highlights: string[];
};

export const TOURS: Tour[] = [
  {
    id: "10003",
    slug: "triad-of-wonders",
    code: "#10003",
    name: "Triad of Wonders",
    category: "short",
    duration: "3 Days / 2 Nights",
    price: 297,
    priceLabel: "From USD 297",
    group: "Small Group (1–6)",
    guide: "Partially Guided",
    img: "/images/sigiriya.jpg",
    route: "Negombo / Colombo → Sigiriya → Kandy → Nuwara Eliya → Ella → Udawalawe",
    summary:
      "An express 3-day introduction covering UNESCO heritage sites, tea plantations, scenic hill-country views, and wildlife.",
    highlights: [
      "Day 1: Colombo / Negombo pickup (6:00 AM), Sigiriya & Kandy highlights.",
      "Day 2: Temple of the Tooth, tea plantations & Nuwara Eliya.",
      "Day 3: Ella viewpoints, Udawalawe wildlife safari & airport drop-off.",
    ],
  },
  {
    id: "248177",
    slug: "serene-sri-lanka",
    code: "#248177",
    name: "Serene Sri Lanka",
    category: "short",
    duration: "5 Days",
    price: 650,
    priceLabel: "From USD 650",
    group: "Small Group (1–6)",
    guide: "Partially Guided",
    img: "/images/ella.jpg",
    route: "Colombo → Cultural Triangle → Kandy → Ella Train → Safari → Colombo",
    summary:
      "Ancient temples, royal citadels, the iconic Kandy–Ella scenic train ride, lush tea estates, and a wildlife safari.",
    highlights: [
      "Balanced 5-day loop starting and ending in Colombo.",
      "Kandy–Ella 2nd-class reserved train ride included (subject to availability).",
      "Optional final night switch to Mirissa or Talalla on request.",
    ],
  },
  {
    id: "248189",
    slug: "exotic-gems-of-lanka",
    code: "#248189",
    name: "Exotic Gems of Lanka",
    category: "classic",
    duration: "8 Days / 7 Nights",
    price: 790,
    priceLabel: "From USD 790",
    group: "Small Group (1–6)",
    guide: "Partially Guided",
    img: "/images/galle.jpg",
    route: "Negombo → Colombo → Nuwara Eliya → Yala Safari → Galle Fort → Negombo",
    summary:
      "Family-friendly classic blending Colombo city streets, tea country, Yala jeep safaris, and Galle's colonial charm.",
    highlights: [
      "Starts and ends in Negombo for easy airport connections.",
      "Combines tea country, Yala National Park safari & Galle Fort.",
      "Flexible pacing suited for all ages.",
    ],
  },
  {
    id: "248736",
    slug: "expedition-sri-lanka",
    code: "#248736",
    name: "Expedition Sri Lanka",
    category: "classic",
    duration: "9 Days",
    price: 1040,
    priceLabel: "From USD 1,040",
    group: "Small Group (1–6)",
    guide: "Partially Guided",
    img: "/images/udawalawe.jpg",
    route: "Colombo → Sigiriya → Dambulla → Kandy → Ella → Yala → Bentota → Kalutara",
    summary:
      "Nine guided days through ancient fortresses, sacred temples, tea country, Yala safari, and golden west-coast beaches.",
    highlights: [
      "Day 1–3: Colombo, Pinnawala, Sigiriya, Dambulla & Kandy.",
      "Day 4–6: Nuwara Eliya, scenic train to Ella, Nine Arches & Yala safari.",
      "Day 7–9: Galle Fort, Madu River, Bentota/Kalutara beach & departure.",
    ],
  },
  {
    id: "166528",
    slug: "serenity-and-adventure",
    code: "#166528",
    name: "Serenity & Adventure",
    category: "private",
    duration: "16 Days",
    price: 3950,
    priceLabel: "From USD 3,950",
    group: "Private Tour",
    guide: "Fully Guided",
    img: "/images/kandy.jpg",
    route: "Chilaw → Wilpattu → Anuradhapura → Sigiriya → Kandy → Gal Oya → Ella → Galle",
    summary:
      "Unhurried private journey featuring Horathapola Estate, Mahoora Camp in Wilpattu, Vedda culture, and Gal Oya boat safaris.",
    highlights: [
      "Days 1–5: Horathapola Estate, Wilpattu (Mahoora Camp) & ancient capitals.",
      "Days 6–12: Sigiriya, Kandy, Vedda village, Gal Oya boat safari & Ella.",
      "Days 13–16: Weligama coast, Galle Fort, Colombo & departure.",
    ],
  },
  {
    id: "389412",
    slug: "timeless-trails-of-sri-lanka",
    code: "#389412",
    name: "Timeless Trails of Sri Lanka",
    category: "private",
    duration: "16 Days",
    price: 5000,
    priceLabel: "From USD 5,000*",
    priceNote: "Confirm current starting rate (live site lists USD 5,000 / USD 6,900).",
    group: "Private Tour",
    guide: "Fully Guided",
    img: "/images/reel-poster.jpg",
    route: "Negombo → Anuradhapura → Sigiriya → Kandy → Ella → Udawalawe → Yala → South Coast",
    summary:
      "Flagship private expedition blending Sri Lanka's ancient capitals, scenic rail, two wildlife safaris, and beaches.",
    highlights: [
      "Days 1–5: Negombo, Anuradhapura, Mihintale, Sigiriya & Polonnaruwa.",
      "Days 6–10: Kandy, tea estates, Nuwara Eliya & Nanu Oya–Ella train.",
      "Days 11–16: Udawalawe, Yala, Mirissa / Bentota beach & Colombo.",
    ],
  },
];