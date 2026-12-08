import { NextResponse } from "next/server";
import { addReservation } from "@/lib/store";
import type { Reservation } from "@/types";

export async function POST(req: Request) {
  const body = await req.json();
  const id = `res-${Date.now()}`;
  const reservation: Reservation = {
    id,
    guestId: "g-001",
    guestName: body.guestName || "Guest",
    hotelSlug: body.hotelSlug,
    roomSlug: body.roomSlug,
    checkIn: body.checkIn,
    checkOut: body.checkOut,
    guests: body.guests,
    rooms: body.rooms,
    status: "Confirmed",
    total: body.total,
    specialRequests: body.specialRequests || "",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  addReservation(reservation);
  return NextResponse.json({ id });
}
