import { describe, it, expect } from "vitest";
import {
  getConcierge,
  addConcierge,
  updateConciergeStatus,
  getReservation,
  updateReservationStatus,
  getRoomStatuses,
  updateRoomStatus,
} from "./store";
import type { ConciergeRequest } from "@/types";

describe("operations store", () => {
  it("concierge: add and update status", () => {
    const before = getConcierge().length;
    const req: ConciergeRequest = {
      id: "test-req-1",
      guestName: "Test Guest",
      hotelSlug: "villa-serena-amalfi",
      type: "Dining",
      title: "Test",
      details: "details",
      status: "New",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    addConcierge(req);
    expect(getConcierge().length).toBe(before + 1);
    expect(getConcierge()[0].id).toBe("test-req-1");
    updateConciergeStatus("test-req-1", "Completed");
    expect(getConcierge().find((r) => r.id === "test-req-1")?.status).toBe(
      "Completed"
    );
  });

  it("reservations: update status (check-in/out)", () => {
    const r = getReservation("res-001");
    expect(r).toBeTruthy();
    updateReservationStatus("res-001", "CheckedIn");
    expect(getReservation("res-001")?.status).toBe("CheckedIn");
    updateReservationStatus("res-001", "CheckedOut");
    expect(getReservation("res-001")?.status).toBe("CheckedOut");
  });

  it("housekeeping: status transition", () => {
    const rs = getRoomStatuses();
    const first = rs[0];
    updateRoomStatus(first.roomNumber, first.hotelSlug, "Dirty");
    const updated = getRoomStatuses().find(
      (r) =>
        r.roomNumber === first.roomNumber && r.hotelSlug === first.hotelSlug
    );
    expect(updated?.status).toBe("Dirty");
    // restore
    updateRoomStatus(first.roomNumber, first.hotelSlug, first.status);
  });

  it("reservation not found returns undefined", () => {
    expect(getReservation("nope")).toBeUndefined();
  });
});
