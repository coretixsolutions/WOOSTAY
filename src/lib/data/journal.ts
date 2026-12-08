import type { JournalPost } from "@/types";
const IMG = (slug: string) => `/images/journal/${slug}.jpg`;

export const journal: JournalPost[] = [
  {
    slug: "art-of-omotenashi",
    title: "The Art of Omotenashi",
    excerpt: "On anticipating a guest's needs before they are spoken.",
    content:
      "Omotenashi is not service performed; it is hospitality felt. At Ryokan Kaze, a guest's preferred tea is noted on arrival and appears, unbidden, each morning. This is the quiet craft we pursue across every WOOSTAY property.",
    image: IMG("art-of-omotenashi"),
    author: "Yuki Tanaka",
    date: "2026-09-12",
    category: "Hospitality",
  },
  {
    slug: "amalfi-lemon",
    title: "Lemons of the Amalfi Coast",
    excerpt: "How a single fruit shapes a coastline's cuisine.",
    content:
      "The sfusato amalfitano lemon is the quiet protagonist of our Amalfi kitchens. From risotto to the evening's limoncello, the lemon threads through every meal at Villa Serena.",
    image: IMG("amalfi-lemon"),
    author: "Marco Bellini",
    date: "2026-08-03",
    category: "Culinary",
  },
  {
    slug: "maldives-reef",
    title: "Guardians of the Reef",
    excerpt: "Protecting the house reef at Atoll Bliss.",
    content:
      "Our marine biologists monitor the reef daily. Guests may join coral-planting sessions and learn how a healthy reef protects both the island and the ocean.",
    image: IMG("maldives-reef"),
    author: "Amira Hassan",
    date: "2026-07-20",
    category: "Sustainability",
  },
  {
    slug: "alpine-wellness",
    title: "Wellness Above the Clouds",
    excerpt: "The alpine spa philosophy at 1,800 metres.",
    content:
      "At altitude, the body slows. Our alpine spa is designed around that slowing — long saunas, cold plunges and silence.",
    image: IMG("alpine-wellness"),
    author: "Lukas Meier",
    date: "2026-06-15",
    category: "Wellness",
  },
];
