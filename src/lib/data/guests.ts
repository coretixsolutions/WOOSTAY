import type { Guest } from "@/types";

export const guests: Guest[] = [
  {
    id: "g-001",
    name: "Eleanor Whitfield",
    email: "eleanor@example.com",
    phone: "+44 7700 900123",
    tier: "Platinum",
    preferences: ["Late checkout", "Feather pillows", "Vegan breakfast"],
    reservations: ["res-001", "res-003"],
  },
  {
    id: "g-002",
    name: "Kenji Yamamoto",
    email: "kenji@example.com",
    phone: "+81 90 1234 5678",
    tier: "Gold",
    preferences: ["Tatami room", "Green tea"],
    reservations: ["res-002"],
  },
  {
    id: "g-003",
    name: "Sofia Rossi",
    email: "sofia@example.com",
    phone: "+39 333 123 4567",
    tier: "Silver",
    preferences: ["Sea view", "Wine pairing"],
    reservations: ["res-004"],
  },
];

export const DEMO_GUEST_ID = "g-001";
