import { describe, it, expect } from "vitest";
import {
  getHotel,
  getDestination,
  getRoom,
  getJournalPost,
  getRoomsForHotel,
  getHotelsForDestination,
  getDiningForHotel,
  getSpaForHotel,
  getExperiencesForHotel,
  getFeaturedHotels,
  getFeaturedRooms,
  hotels,
  destinations,
  rooms,
  dining,
  spas,
  offers,
  journal,
} from "./index";

describe("data helpers", () => {
  it("finds hotel by slug", () => {
    expect(getHotel("villa-serena-amalfi")?.name).toBe("Villa Serena");
    expect(getHotel("missing")).toBeUndefined();
  });
  it("finds destination", () => {
    expect(getDestination("kyoto")?.country).toBe("Japan");
  });
  it("finds room", () => {
    expect(getRoom("kaze-tatami-suite")?.hotelSlug).toBe("ryokan-kaze");
  });
  it("finds journal post", () => {
    expect(getJournalPost("art-of-omotenashi")).toBeTruthy();
  });
  it("rooms for hotel", () => {
    const rs = getRoomsForHotel("villa-serena-amalfi");
    expect(rs.length).toBeGreaterThan(0);
    expect(rs.every((r) => r.hotelSlug === "villa-serena-amalfi")).toBe(true);
  });
  it("hotels for destination", () => {
    const hs = getHotelsForDestination("amalfi-coast");
    expect(hs.length).toBe(2);
  });
  it("dining for hotel", () => {
    expect(getDiningForHotel("ryokan-kaze").length).toBe(1);
    expect(getDiningForHotel("nope").length).toBe(0);
  });
  it("spa for hotel", () => {
    expect(getSpaForHotel("atoll-bliss")?.name).toBe("Atoll Spa");
    expect(getSpaForHotel("nope")).toBeUndefined();
  });
  it("experiences for hotel", () => {
    expect(getExperiencesForHotel("atoll-bliss").length).toBeGreaterThan(0);
  });
  it("featured collections", () => {
    expect(getFeaturedHotels().every((h) => h.featured)).toBe(true);
    expect(getFeaturedRooms().every((r) => r.featured)).toBe(true);
  });
  it("data integrity: hotels reference valid destinations", () => {
    const destSlugs = new Set(destinations.map((d) => d.slug));
    for (const h of hotels) expect(destSlugs.has(h.destinationSlug)).toBe(true);
  });
  it("data integrity: rooms reference valid hotels", () => {
    const hotelSlugs = new Set(hotels.map((h) => h.slug));
    for (const r of rooms) expect(hotelSlugs.has(r.hotelSlug)).toBe(true);
  });
  it("data integrity: dining/spa reference valid hotels", () => {
    const hotelSlugs = new Set(hotels.map((h) => h.slug));
    for (const d of dining) expect(hotelSlugs.has(d.hotelSlug)).toBe(true);
    for (const s of spas) expect(hotelSlugs.has(s.hotelSlug)).toBe(true);
  });
  it("offers and journal have content", () => {
    expect(offers.length).toBeGreaterThan(0);
    expect(journal.length).toBeGreaterThan(0);
    expect(journal.every((p) => p.slug && p.title && p.content)).toBe(true);
  });
});
