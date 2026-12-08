import type { Offer } from "@/types";
const IMG = (slug: string) => `/images/offers/${slug}.jpg`;

export const offers: Offer[] = [
  {
    slug: "early-booking",
    title: "Early Booking Privilege",
    description:
      "Reserve 90 days ahead and enjoy 15% off and a complimentary room upgrade.",
    image: IMG("early-booking"),
    discount: "15% off",
    validUntil: "2026-12-31",
    code: "EARLY15",
    hotelSlug: "villa-serena-amalfi",
  },
  {
    slug: "honeymoon",
    title: "Honeymoon Escape",
    description: "Champagne on arrival, couples spa and a sunset cruise.",
    image: IMG("honeymoon"),
    discount: "Package",
    validUntil: "2026-12-31",
    code: "HONEYMOON",
    hotelSlug: "atoll-bliss",
  },
  {
    slug: "alpine-winter",
    title: "Alpine Winter Retreat",
    description: "Seven nights for the price of six, with ski passes included.",
    image: IMG("alpine-winter"),
    discount: "7 for 6",
    validUntil: "2027-03-31",
    code: "ALPINE76",
    hotelSlug: "alpine-lodge-graubunden",
  },
  {
    slug: "kyoto-spring",
    title: "Kyoto Spring Blossom",
    description: "Stay three nights and receive a private tea ceremony.",
    image: IMG("kyoto-spring"),
    discount: "3 nights",
    validUntil: "2027-04-30",
    code: "SAKURA",
    hotelSlug: "ryokan-kaze",
  },
];
