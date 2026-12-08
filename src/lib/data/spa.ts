import type { Spa } from "@/types";

const IMG = (slug: string) => `/images/spa/${slug}.jpg`;

export const spas: Spa[] = [
  {
    slug: "serena-spa",
    name: "Serena Spa",
    hotelSlug: "villa-serena-amalfi",
    description: "A cliffside spa with sea-view treatment rooms.",
    image: IMG("serena-spa"),
    treatments: [
      "Lemon body ritual",
      "Hot stone massage",
      "Couples suite",
      "Sea salt scrub",
    ],
  },
  {
    slug: "kaze-onsen",
    name: "Kaze Onsen",
    hotelSlug: "ryokan-kaze",
    description: "Private and communal hinoki onsen.",
    image: IMG("kaze-onsen"),
    treatments: ["Hinoki soak", "Shiatsu", "Facial", "Aromatherapy"],
  },
  {
    slug: "atoll-spa",
    name: "Atoll Spa",
    hotelSlug: "atoll-bliss",
    description: "Overwater treatment pavilions.",
    image: IMG("atoll-spa"),
    treatments: ["Coral massage", "Sunset ritual", "Body wrap", "Reflexology"],
  },
  {
    slug: "alpine-spa",
    name: "Alpine Spa",
    hotelSlug: "alpine-lodge-graubunden",
    description: "A 2,000 sqm wellness sanctuary.",
    image: IMG("alpine-spa"),
    treatments: [
      "Alpine stone massage",
      "Sauna circuit",
      "Hydrotherapy",
      "Facial",
    ],
  },
];
