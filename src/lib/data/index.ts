export { destinations } from "./destinations";
export { hotels } from "./hotels";
export { rooms } from "./rooms";
export { dining } from "./dining";
export { spas } from "./spa";
export { experiences } from "./experiences";
export { offers } from "./offers";
export { journal } from "./journal";
export { guests, DEMO_GUEST_ID } from "./guests";
export { reservations } from "./reservations";
export { staff } from "./staff";
export { roomStatuses } from "./room-status";
export { conciergeRequests } from "./concierge";

import { destinations } from "./destinations";
import { hotels } from "./hotels";
import { rooms } from "./rooms";
import { dining } from "./dining";
import { spas } from "./spa";
import { experiences } from "./experiences";
import { journal } from "./journal";

export function getHotel(slug: string) {
  return hotels.find((h) => h.slug === slug);
}
export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}
export function getRoom(slug: string) {
  return rooms.find((r) => r.slug === slug);
}
export function getJournalPost(slug: string) {
  return journal.find((p) => p.slug === slug);
}
export function getRoomsForHotel(hotelSlug: string) {
  return rooms.filter((r) => r.hotelSlug === hotelSlug);
}
export function getHotelsForDestination(destSlug: string) {
  return hotels.filter((h) => h.destinationSlug === destSlug);
}
export function getDiningForHotel(hotelSlug: string) {
  return dining.filter((d) => d.hotelSlug === hotelSlug);
}
export function getSpaForHotel(hotelSlug: string) {
  return spas.find((s) => s.hotelSlug === hotelSlug);
}
export function getExperiencesForHotel(hotelSlug: string) {
  return experiences.filter((e) => e.hotelSlug === hotelSlug);
}
export function getFeaturedHotels() {
  return hotels.filter((h) => h.featured);
}
export function getFeaturedRooms() {
  return rooms.filter((r) => r.featured);
}
