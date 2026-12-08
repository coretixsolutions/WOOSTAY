import type { RoomStatus } from "@/types";
export const roomStatuses: RoomStatus[] = [
  {
    roomNumber: "101",
    hotelSlug: "villa-serena-amalfi",
    roomSlug: "serena-sea-view-suite",
    status: "Clean",
    lastCleaned: "2026-12-05T08:00:00Z",
  },
  {
    roomNumber: "102",
    hotelSlug: "villa-serena-amalfi",
    roomSlug: "serena-garden-room",
    status: "Dirty",
    lastCleaned: "2026-12-04T14:00:00Z",
  },
  {
    roomNumber: "201",
    hotelSlug: "villa-serena-amalfi",
    roomSlug: "serena-cliff-villa",
    status: "Occupied",
    lastCleaned: "2026-12-05T07:30:00Z",
  },
  {
    roomNumber: "301",
    hotelSlug: "ryokan-kaze",
    roomSlug: "kaze-tatami-suite",
    status: "Inspected",
    lastCleaned: "2026-12-05T09:00:00Z",
  },
  {
    roomNumber: "302",
    hotelSlug: "ryokan-kaze",
    roomSlug: "kaze-river-view",
    status: "Maintenance",
    lastCleaned: "2026-12-03T10:00:00Z",
  },
  {
    roomNumber: "A1",
    hotelSlug: "atoll-bliss",
    roomSlug: "atoll-overwater-villa",
    status: "Clean",
    lastCleaned: "2026-12-05T06:00:00Z",
  },
  {
    roomNumber: "A2",
    hotelSlug: "atoll-bliss",
    roomSlug: "atoll-beach-villa",
    status: "Occupied",
    lastCleaned: "2026-12-05T06:30:00Z",
  },
  {
    roomNumber: "C1",
    hotelSlug: "caldera-house",
    roomSlug: "caldera-cliff-suite",
    status: "Occupied",
    lastCleaned: "2026-12-05T07:00:00Z",
  },
];
