"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getHotel, getRoom } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Reservation } from "@/types";

export default function ReservationDetailAdmin() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const [r, setR] = useState<Reservation | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/reservations/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setR(data);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function updateStatus(status: string) {
    await fetch(`/api/reservations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const res = await fetch(`/api/reservations/${id}`);
    setR(await res.json());
  }

  if (!r) return <p>Loading…</p>;
  const hotel = getHotel(r.hotelSlug);
  const room = getRoom(r.roomSlug);
  return (
    <div>
      <h1 className="mb-2 font-serif text-3xl">Reservation {r.id}</h1>
      <p className="text-muted mb-6">
        {hotel?.name} · {room?.name}
      </p>
      <div className="bg-surface border-border max-w-xl space-y-3 rounded-2xl border p-6 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Guest</span>
          <span>{r.guestName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Dates</span>
          <span>
            {formatDate(r.checkIn)} → {formatDate(r.checkOut)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Guests / Rooms</span>
          <span>
            {r.guests} / {r.rooms}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Status</span>
          <span className="font-medium">{r.status}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Total</span>
          <span className="font-medium">{formatCurrency(r.total)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Special requests</span>
          <span>{r.specialRequests || "—"}</span>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={() => updateStatus("CheckedIn")}
          className="bg-forest text-ivory h-11 rounded-full px-5 text-sm"
        >
          Check in
        </button>
        <button
          onClick={() => updateStatus("CheckedOut")}
          className="bg-champagne text-charcoal h-11 rounded-full px-5 text-sm"
        >
          Check out
        </button>
        <button
          onClick={() => updateStatus("Cancelled")}
          className="border-border h-11 rounded-full border px-5 text-sm"
        >
          Cancel
        </button>
        <button
          onClick={() => router.back()}
          className="border-border h-11 rounded-full border px-5 text-sm"
        >
          Back
        </button>
      </div>
    </div>
  );
}
