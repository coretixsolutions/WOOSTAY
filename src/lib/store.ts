import { reservations as seedRes } from "@/lib/data/reservations";
import { conciergeRequests as seedConc } from "@/lib/data/concierge";
import { roomStatuses as seedRooms } from "@/lib/data/room-status";
import type { Reservation, ConciergeRequest, RoomStatus } from "@/types";

// Mutable in-memory store (persists for the lifetime of the dev server process)
let reservations: Reservation[] = JSON.parse(JSON.stringify(seedRes));
let concierge: ConciergeRequest[] = JSON.parse(JSON.stringify(seedConc));
let roomStatuses: RoomStatus[] = JSON.parse(JSON.stringify(seedRooms));

export function getReservations() {
  return reservations;
}
export function getReservation(id: string) {
  return reservations.find((r) => r.id === id);
}
export function addReservation(r: Reservation) {
  reservations = [r, ...reservations];
}
export function updateReservationStatus(
  id: string,
  status: Reservation["status"]
) {
  reservations = reservations.map((r) => (r.id === id ? { ...r, status } : r));
}

export function getConcierge() {
  return concierge;
}
export function addConcierge(r: ConciergeRequest) {
  concierge = [r, ...concierge];
}
export function updateConciergeStatus(
  id: string,
  status: ConciergeRequest["status"]
) {
  concierge = concierge.map((r) =>
    r.id === id ? { ...r, status, updatedAt: new Date().toISOString() } : r
  );
}

export function getRoomStatuses() {
  return roomStatuses;
}
export function updateRoomStatus(
  roomNumber: string,
  hotelSlug: string,
  status: RoomStatus["status"]
) {
  roomStatuses = roomStatuses.map((r) =>
    r.roomNumber === roomNumber && r.hotelSlug === hotelSlug
      ? { ...r, status, lastCleaned: new Date().toISOString() }
      : r
  );
}
