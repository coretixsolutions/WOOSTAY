import { describe, it, expect } from "vitest";
import { hotels, destinations } from "@/lib/data";
import {
  normalize,
  parsePositiveInt,
  parseSearchParams,
  parseFilters,
  parseSort,
  hotelMatchesQuery,
  destinationMatchesQuery,
  searchHotels,
  sortHotels,
  propertyTypeOf,
  buildSuggestions,
} from "./search";

describe("search helpers", () => {
  it("normalizes strings", () => {
    expect(normalize("  Maldives  ")).toBe("maldives");
    expect(normalize("St.   Moritz")).toBe("st. moritz");
  });

  it("parses positive ints with bounds and fallback", () => {
    expect(parsePositiveInt("3", 2, 1, 12)).toBe(3);
    expect(parsePositiveInt(undefined, 2, 1, 12)).toBe(2);
    expect(parsePositiveInt("-1", 2, 1, 12)).toBe(1);
    expect(parsePositiveInt("99", 2, 1, 12)).toBe(12);
    expect(parsePositiveInt("abc", 2, 1, 12)).toBe(2);
  });

  it("parses search params from URL", () => {
    const p = parseSearchParams({
      destination: "Maldives",
      checkIn: "2027-01-10",
      checkOut: "2027-01-15",
      adults: "2",
      rooms: "1",
    });
    expect(p.destination).toBe("Maldives");
    expect(p.checkIn).toBe("2027-01-10");
    expect(p.checkOut).toBe("2027-01-15");
    expect(p.adults).toBe(2);
    expect(p.rooms).toBe(1);
  });

  it("accepts guests as alias for adults", () => {
    const p = parseSearchParams({ guests: "4" });
    expect(p.adults).toBe(4);
  });

  it("parses filters and sort", () => {
    expect(
      parseFilters({
        dest: "maldives",
        type: "Villa",
        amenity: "Spa",
        minPrice: "500",
        maxPrice: "1500",
      })
    ).toEqual({
      destinationSlug: "maldives",
      propertyType: "Villa",
      amenity: "Spa",
      minPrice: 500,
      maxPrice: 1500,
    });
    expect(parseSort({ sort: "price-asc" })).toBe("price-asc");
    expect(parseSort({ sort: "nope" })).toBe("recommended");
  });
});

describe("destination matching", () => {
  it("matches destination name case-insensitively", () => {
    expect(destinationMatchesQuery("maldives", "maldives")).toBe(true);
    expect(destinationMatchesQuery("maldives", "MALDIVES")).toBe(true);
  });

  it("matches aliases and cities", () => {
    expect(destinationMatchesQuery("amalfi-coast", "Positano")).toBe(true);
    expect(destinationMatchesQuery("swiss-alps", "St. Moritz")).toBe(true);
    expect(destinationMatchesQuery("kyoto", "Arashiyama")).toBe(true);
  });

  it("does not match unrelated destination", () => {
    expect(destinationMatchesQuery("maldives", "Kyoto")).toBe(false);
  });
});

describe("hotel matching", () => {
  it("matches by destination name", () => {
    const maldives = hotels.filter((h) => hotelMatchesQuery(h, "Maldives"));
    expect(maldives.map((h) => h.slug).sort()).toEqual([
      "atoll-bliss",
      "lagoon-villa-maldives",
    ]);
  });

  it("matches by city", () => {
    const pos = hotels.filter((h) => hotelMatchesQuery(h, "Positano"));
    expect(pos).toHaveLength(1);
    expect(pos[0].slug).toBe("villa-serena-amalfi");
  });

  it("matches by region/country", () => {
    const japan = hotels.filter((h) => hotelMatchesQuery(h, "Japan"));
    expect(japan.length).toBeGreaterThanOrEqual(2);
    const campania = hotels.filter((h) => hotelMatchesQuery(h, "Campania"));
    expect(campania.length).toBeGreaterThanOrEqual(2);
  });

  it("matches by hotel name", () => {
    const r = hotels.filter((h) => hotelMatchesQuery(h, "Caldera House"));
    expect(r).toHaveLength(1);
  });

  it("is case-insensitive and trims", () => {
    expect(hotels.filter((h) => hotelMatchesQuery(h, "  bali  ")).length).toBe(
      2
    );
  });

  it("returns all for empty query", () => {
    expect(hotels.filter((h) => hotelMatchesQuery(h, ""))).toHaveLength(
      hotels.length
    );
  });

  it("returns none for unknown destination", () => {
    expect(
      hotels.filter((h) => hotelMatchesQuery(h, "Mars Colony"))
    ).toHaveLength(0);
  });
});

describe("searchHotels filters", () => {
  const baseFilters = {
    destinationSlug: "",
    propertyType: "",
    amenity: "",
    minPrice: 0,
    maxPrice: 100000,
  };

  it("filters by destination slug", () => {
    const r = searchHotels(hotels, "", {
      ...baseFilters,
      destinationSlug: "bali",
    });
    expect(r.every((h) => h.destinationSlug === "bali")).toBe(true);
    expect(r).toHaveLength(2);
  });

  it("filters by property type", () => {
    const r = searchHotels(hotels, "", {
      ...baseFilters,
      propertyType: "Villa",
    });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((h) => propertyTypeOf(h) === "Villa")).toBe(true);
  });

  it("filters by amenity", () => {
    const r = searchHotels(hotels, "", { ...baseFilters, amenity: "Spa" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((h) => h.amenities.includes("Spa"))).toBe(true);
  });

  it("filters by price range", () => {
    const r = searchHotels(hotels, "", {
      ...baseFilters,
      minPrice: 800,
      maxPrice: 1000,
    });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((h) => h.priceFrom >= 800 && h.priceFrom <= 1000)).toBe(
      true
    );
  });

  it("combines query and filters", () => {
    const r = searchHotels(hotels, "Japan", {
      ...baseFilters,
      amenity: "Garden",
    });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((h) => h.country === "Japan")).toBe(true);
  });

  it("clears to full set when filters are default", () => {
    expect(searchHotels(hotels, "", baseFilters)).toHaveLength(hotels.length);
  });
});

describe("sorting", () => {
  it("sorts by price asc", () => {
    const r = sortHotels(hotels, "price-asc");
    for (let i = 1; i < r.length; i++)
      expect(r[i].priceFrom).toBeGreaterThanOrEqual(r[i - 1].priceFrom);
  });

  it("sorts by price desc", () => {
    const r = sortHotels(hotels, "price-desc");
    for (let i = 1; i < r.length; i++)
      expect(r[i].priceFrom).toBeLessThanOrEqual(r[i - 1].priceFrom);
  });

  it("sorts by name", () => {
    const r = sortHotels(hotels, "name");
    for (let i = 1; i < r.length; i++)
      expect(r[i].name.localeCompare(r[i - 1].name)).toBeGreaterThanOrEqual(0);
  });

  it("recommended puts featured first", () => {
    const r = sortHotels(hotels, "recommended");
    const firstNonFeatured = r.findIndex((h) => !h.featured);
    const lastFeatured = [...r].reverse().findIndex((h) => h.featured);
    if (firstNonFeatured !== -1 && lastFeatured !== -1) {
      expect(firstNonFeatured).toBeGreaterThan(0);
    }
  });
});

describe("suggestions", () => {
  it("returns destinations for empty query", () => {
    const s = buildSuggestions("");
    expect(s.length).toBeGreaterThan(0);
    expect(s.some((x) => x.type === "destination")).toBe(true);
  });

  it("returns matching destination suggestions", () => {
    const s = buildSuggestions("Mald");
    expect(s.some((x) => x.label === "Maldives")).toBe(true);
  });

  it("returns city suggestions", () => {
    const s = buildSuggestions("Positano");
    expect(s.some((x) => x.label === "Positano" && x.type === "location")).toBe(
      true
    );
  });

  it("returns hotel name suggestions", () => {
    const s = buildSuggestions("Caldera");
    expect(s.some((x) => x.label === "Caldera House")).toBe(true);
  });

  it("returns empty for unknown", () => {
    expect(buildSuggestions("zzzzzz")).toHaveLength(0);
  });
});

describe("data integrity for search", () => {
  it("every hotel destination exists", () => {
    const slugs = new Set(destinations.map((d) => d.slug));
    for (const h of hotels) expect(slugs.has(h.destinationSlug)).toBe(true);
  });
});
