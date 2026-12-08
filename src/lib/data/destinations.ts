import type { Destination } from "@/types";

export const destinations: Destination[] = [
  {
    slug: "amalfi-coast",
    name: "Amalfi Coast",
    country: "Italy",
    region: "Campania",
    description: "Cliffside villages, lemon groves and the Tyrrhenian Sea.",
    longDescription:
      "A dramatic coastline where pastel villages cling to cliffs above the Tyrrhenian Sea. WOOSTAY's Amalfi collection pairs private terraces with Michelin-starred dining and boat access to hidden coves.",
    image: "/images/destinations/amalfi-coast.jpg",
    hotels: ["villa-serena-amalfi", "palazzo-mare"],
    highlights: [
      "Private boat transfers",
      "Lemon grove tours",
      "Cliffside infinity pools",
    ],
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    region: "Kansai",
    description: "Temples, gardens and the quiet art of hospitality.",
    longDescription:
      "Ancient temples, moss gardens and the refined quiet of ryokan-inspired living. Our Kyoto properties honour omotenashi — the art of anticipating every need before it is spoken.",
    image: "/images/destinations/kyoto.jpg",
    hotels: ["ryokan-kaze", "garden-house-kyoto"],
    highlights: ["Tea ceremony", "Zen garden suites", "Kaiseki dining"],
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "Indian Ocean",
    description: "Overwater villas and turquoise lagoons.",
    longDescription:
      "Powder-white sand and luminous lagoons. Our Maldivian sanctuaries are reached only by seaplane, with overwater villas, house reefs and sunset dhoni cruises.",
    image: "/images/destinations/maldives.jpg",
    hotels: ["atoll-bliss", "lagoon-villa-maldives"],
    highlights: [
      "Overwater villas",
      "House reef snorkelling",
      "Seaplane arrival",
    ],
  },
  {
    slug: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    region: "Graubünden",
    description: "Snow peaks, chalets and alpine wellness.",
    longDescription:
      "High-altitude chalets wrapped in pine forest, with panoramic spas, fondue by the fire and ski-in access to pristine slopes.",
    image: "/images/destinations/swiss-alps.jpg",
    hotels: ["alpine-lodge-graubunden", "peak-resort-davos"],
    highlights: ["Ski-in/ski-out", "Alpine spa", "Fondue evenings"],
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "Cyclades",
    description: "Caldera views and whitewashed serenity.",
    longDescription:
      "Whitewashed terraces overlooking the caldera, where sunsets paint the sky in amber and rose. Our Santorini houses are carved into the cliff with private plunge pools.",
    image: "/images/destinations/santorini.jpg",
    hotels: ["caldera-house", "aegean-retreat"],
    highlights: ["Caldera sunset", "Wine tasting", "Private plunge pools"],
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Ubud",
    description: "Rice terraces, temples and jungle calm.",
    longDescription:
      "Jungle-fringed villas above the Ayung River, with open-air pavilions, healing spa rituals and farm-to-table dining.",
    image: "/images/destinations/bali.jpg",
    hotels: ["jungle-sanctuary-ubud", "rice-terrace-villa"],
    highlights: ["Jungle yoga", "Rice terrace walks", "Balinese healing"],
  },
];
