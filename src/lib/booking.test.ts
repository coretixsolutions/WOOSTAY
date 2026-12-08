import { describe, it, expect } from "vitest";
import {
  nightsBetween,
  validateDates,
  validateGuests,
  roomFitsCapacity,
  calculateTotal,
  validateGuestDetails,
} from "./booking";

describe("booking helpers", () => {
  it("calculates nights", () => {
    expect(nightsBetween("2027-10-12", "2027-10-16")).toBe(4);
    expect(nightsBetween("", "2026-10-16")).toBe(0);
    expect(nightsBetween("bad", "2026-10-16")).toBe(0);
  });

  it("validates dates", () => {
    expect(validateDates("2027-10-12", "2027-10-16").valid).toBe(true);
    expect(validateDates("2027-10-16", "2027-10-12").valid).toBe(false);
    expect(validateDates("2027-10-12", "2027-10-12").valid).toBe(false);
    expect(validateDates("", "2026-10-12").valid).toBe(false);
  });

  it("rejects past check-in", () => {
    const past = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const future = new Date(Date.now() + 86400000 * 2)
      .toISOString()
      .slice(0, 10);
    expect(validateDates(past, future).valid).toBe(false);
  });

  it("validates guests", () => {
    expect(validateGuests(2, 1).valid).toBe(true);
    expect(validateGuests(0, 1).valid).toBe(false);
    expect(validateGuests(13, 1).valid).toBe(false);
    expect(validateGuests(5, 1).valid).toBe(false); // too many for 1 room
    expect(validateGuests(2, 0).valid).toBe(false);
  });

  it("room capacity fit", () => {
    expect(roomFitsCapacity(2, 2, 1)).toBe(true);
    expect(roomFitsCapacity(2, 4, 1)).toBe(false);
    expect(roomFitsCapacity(4, 4, 2)).toBe(true);
  });

  it("calculates total", () => {
    expect(calculateTotal(100, 3, 2)).toBe(600);
    expect(calculateTotal(100, 0, 1)).toBe(0);
    expect(calculateTotal(100, 2, 0)).toBe(0);
  });

  it("validates guest details", () => {
    expect(validateGuestDetails("Eleanor", "e@x.com").valid).toBe(true);
    expect(validateGuestDetails("", "e@x.com").valid).toBe(false);
    expect(validateGuestDetails("Eleanor", "bad").valid).toBe(false);
  });
});
