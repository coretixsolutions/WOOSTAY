import type { Hotel } from "@/types";
import { destinations } from "@/lib/data";
import { hotels as allHotelsData } from "@/lib/data/hotels";

export type SearchParams = {
  destination: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  rooms: number;
  children: number;
};

export type SearchFilters = {
  destinationSlug: string;
  propertyType: string;
  amenity: string;
  minPrice: number;
  maxPrice: number;
};

export type SortKey = "recommended" | "price-asc" | "price-desc" | "name";

export function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

export function parsePositiveInt(
  value: string | undefined,
  fallback: number,
  min: number,
  max: number
): number {
  if (value === undefined || value === "") return fallback;
  const n = Number(value);
  if (!Number.isInteger(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function parseSearchParams(
  sp: Record<string, string | string[] | undefined>
): SearchParams {
  const pick = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
  return {
    destination: (pick("destination") ?? "").toString(),
    checkIn: (pick("checkIn") ?? "").toString(),
    checkOut: (pick("checkOut") ?? "").toString(),
    adults: parsePositiveInt(pick("adults") ?? pick("guests"), 2, 1, 12),
    rooms: parsePositiveInt(pick("rooms"), 1, 1, 8),
    children: parsePositiveInt(pick("children"), 0, 0, 10),
  };
}

export function parseFilters(
  sp: Record<string, string | string[] | undefined>
): SearchFilters {
  const pick = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
  return {
    destinationSlug: (pick("dest") ?? "").toString(),
    propertyType: (pick("type") ?? "").toString(),
    amenity: (pick("amenity") ?? "").toString(),
    minPrice: parsePositiveInt(pick("minPrice"), 0, 0, 100000),
    maxPrice: parsePositiveInt(pick("maxPrice"), 100000, 0, 100000),
  };
}

export function parseSort(
  sp: Record<string, string | string[] | undefined>
): SortKey {
  const v = sp["sort"];
  const s = Array.isArray(v) ? v[0] : v;
  if (s === "price-asc" || s === "price-desc" || s === "name") return s;
  return "recommended";
}

// Destination-level aliases (match all hotels in the destination)
const DESTINATION_ALIASES: Record<string, string[]> = {
  "amalfi-coast": ["amalfi", "amalfi coast", "campania", "italy"],
  kyoto: ["kyoto", "kansai", "japan"],
  maldives: ["maldives", "indian ocean"],
  "swiss-alps": ["swiss alps", "switzerland", "graubunden", "alps"],
  santorini: ["santorini", "cyclades", "greece"],
  bali: ["bali", "indonesia"],
};

// City/landmark aliases that only match hotels whose location contains them
const LOCATION_ALIASES: string[] = [
  "positano",
  "ravello",
  "arashiyama",
  "higashiyama",
  "baa atoll",
  "north male atoll",
  "male",
  "st moritz",
  "st. moritz",
  "davos",
  "oia",
  "imerovigli",
  "ubud",
  "caldera",
];

function wholeWord(h: string, q: string): boolean {
  if (!h || h.length < 3) return false;
  const re = new RegExp(`\\b${h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`);
  return re.test(q);
}

function fieldMatch(haystacks: string[], q: string): boolean {
  return haystacks.some((h) => {
    if (!h) return false;
    if (h.includes(q)) return true;
    if (q.includes(h) && wholeWord(h, q)) return true;
    return false;
  });
}

export function destinationMatchesQuery(
  destinationSlug: string,
  query: string
): boolean {
  const q = normalize(query);
  if (!q) return true;
  const dest = destinations.find((d) => d.slug === destinationSlug);
  if (!dest) return false;
  const haystacks = [
    dest.name,
    dest.country,
    dest.region,
    dest.slug.replace(/-/g, " "),
    ...(DESTINATION_ALIASES[destinationSlug] ?? []),
  ].map(normalize);
  if (fieldMatch(haystacks, q)) return true;
  // also match if any hotel in this destination is located in a place matching q
  const hotelsInDest = allHotelsData.filter(
    (h) => h.destinationSlug === destinationSlug
  );
  return hotelsInDest.some((h) => normalize(h.location).includes(q));
}

export function hotelMatchesQuery(hotel: Hotel, query: string): boolean {
  const q = normalize(query);
  if (!q) return true;

  const dest = destinations.find((d) => d.slug === hotel.destinationSlug);

  const hotelHaystacks = [
    hotel.name,
    hotel.location,
    hotel.country,
    hotel.region,
    hotel.tagline,
  ].map(normalize);

  const destHaystacks = dest
    ? [
        dest.name,
        dest.country,
        dest.region,
        ...(DESTINATION_ALIASES[dest.slug] ?? []),
      ].map(normalize)
    : [];

  // Hotel-level match
  if (fieldMatch(hotelHaystacks, q)) return true;

  // Location alias match (only if hotel.location contains the alias)
  const loc = normalize(hotel.location);
  for (const alias of LOCATION_ALIASES) {
    const a = normalize(alias);
    if (loc.includes(a) && wholeWord(a, q) && q.includes(a)) {
      // ensure the alias is a whole word in the query
      if (
        new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(q)
      )
        return true;
    }
  }

  // Destination-level match
  if (fieldMatch(destHaystacks, q)) return true;

  // token match across all haystacks
  const tokens = q.split(" ").filter(Boolean);
  if (tokens.length > 1) {
    const all = [...hotelHaystacks, ...destHaystacks].join(" ");
    return tokens.every((t) => all.includes(t));
  }
  return false;
}

export function searchHotels(
  allHotels: Hotel[],
  query: string,
  filters: SearchFilters
): Hotel[] {
  return allHotels.filter((h) => {
    if (!hotelMatchesQuery(h, query)) return false;
    if (
      filters.destinationSlug &&
      h.destinationSlug !== filters.destinationSlug
    )
      return false;
    if (filters.propertyType && propertyTypeOf(h) !== filters.propertyType)
      return false;
    if (filters.amenity) {
      const a = normalize(filters.amenity);
      if (!h.amenities.some((x) => normalize(x) === a)) return false;
    }
    if (h.priceFrom < filters.minPrice) return false;
    if (h.priceFrom > filters.maxPrice) return false;
    return true;
  });
}

export function propertyTypeOf(hotel: Hotel): string {
  const n = hotel.name.toLowerCase();
  if (n.includes("villa")) return "Villa";
  if (n.includes("ryokan")) return "Ryokan";
  if (n.includes("palazzo")) return "Palace";
  if (n.includes("lodge")) return "Lodge";
  if (n.includes("resort")) return "Resort";
  if (n.includes("retreat")) return "Retreat";
  if (n.includes("house")) return "House";
  return "Hotel";
}

export function sortHotels(hotels: Hotel[], sort: SortKey): Hotel[] {
  const copy = [...hotels];
  switch (sort) {
    case "price-asc":
      return copy.sort(
        (a, b) => a.priceFrom - b.priceFrom || a.name.localeCompare(b.name)
      );
    case "price-desc":
      return copy.sort(
        (a, b) => b.priceFrom - a.priceFrom || a.name.localeCompare(b.name)
      );
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "recommended":
    default:
      return copy.sort((a, b) => {
        const fa = a.featured ? 1 : 0;
        const fb = b.featured ? 1 : 0;
        return fb - fa || b.rating - a.rating || a.priceFrom - b.priceFrom;
      });
  }
}

export type Suggestion = {
  label: string;
  sublabel: string;
  value: string;
  type: "destination" | "hotel" | "location";
};

export function buildSuggestions(query: string, limit = 8): Suggestion[] {
  const q = normalize(query);
  if (!q) {
    return destinations.slice(0, limit).map((d) => ({
      label: d.name,
      sublabel: `${d.country} · ${d.region}`,
      value: d.name,
      type: "destination" as const,
    }));
  }

  const out: Suggestion[] = [];
  const seen = new Set<string>();

  for (const d of destinations) {
    if (destinationMatchesQuery(d.slug, q)) {
      const key = `dest:${d.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push({
          label: d.name,
          sublabel: `${d.country} · ${d.region}`,
          value: d.name,
          type: "destination",
        });
      }
    }
  }

  for (const h of allHotelsData) {
    const city = h.location.split(",")[0].trim();
    if (normalize(city).includes(q) || q.includes(normalize(city))) {
      const key = `loc:${normalize(city)}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push({
          label: city,
          sublabel: `${h.country} · City`,
          value: city,
          type: "location",
        });
      }
    }
  }

  for (const h of allHotelsData) {
    if (normalize(h.name).includes(q)) {
      const key = `hotel:${h.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push({
          label: h.name,
          sublabel: `${h.location} · Property`,
          value: h.name,
          type: "hotel",
        });
      }
    }
  }

  return out.slice(0, limit);
}

export function getAllHotels(): Hotel[] {
  return allHotelsData;
}
