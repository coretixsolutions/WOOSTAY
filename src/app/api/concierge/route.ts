import { NextResponse } from "next/server";
import { getConcierge, addConcierge, updateConciergeStatus } from "@/lib/store";
import type { ConciergeRequest } from "@/types";

export async function GET() {
  return NextResponse.json(getConcierge());
}

export async function POST(req: Request) {
  const body = await req.json();
  const r: ConciergeRequest = {
    id: `req-${Date.now()}`,
    guestId: body.guestId,
    guestName: body.guestName,
    hotelSlug: body.hotelSlug,
    type: body.type,
    title: body.title,
    details: body.details,
    status: "New",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  addConcierge(r);
  return NextResponse.json(r);
}

export async function PATCH(req: Request) {
  const body = await req.json();
  updateConciergeStatus(body.id, body.status);
  return NextResponse.json({ ok: true });
}
