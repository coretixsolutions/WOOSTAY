import { NextResponse } from "next/server";
import { getRoomStatuses, updateRoomStatus } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getRoomStatuses());
}

export async function PATCH(req: Request) {
  const body = await req.json();
  updateRoomStatus(body.roomNumber, body.hotelSlug, body.status);
  return NextResponse.json({ ok: true });
}
