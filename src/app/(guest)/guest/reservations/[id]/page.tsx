import { notFound } from "next/navigation";
import { getReservation } from "@/lib/store";
import { getHotel, getRoom } from "@/lib/data";
import { formatDate, formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/layout/section-heading";
import Link from "next/link";

export default async function ReservationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const r = getReservation(id);
  if (!r) notFound();
  const hotel = getHotel(r.hotelSlug);
  const room = getRoom(r.roomSlug);
  return (
    <div>
      <SectionHeading title="Reservation detail" description={r.id} />
      <div className="bg-surface border-border mt-8 max-w-2xl space-y-3 rounded-2xl border p-6 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Status</span>
          <Badge>{r.status}</Badge>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Property</span>
          <span>{hotel?.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Room</span>
          <span>{room?.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Dates</span>
          <span>
            {formatDate(r.checkIn)} → {formatDate(r.checkOut)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Guests</span>
          <span>{r.guests}</span>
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
      <div className="mt-6 flex gap-3">
        <Link
          href="/guest/concierge"
          className="bg-forest text-ivory h-11 rounded-full px-5 text-sm leading-[44px]"
        >
          Make a request
        </Link>
        <Link
          href="/guest/reservations"
          className="border-border h-11 rounded-full border px-5 text-sm leading-[44px]"
        >
          Back
        </Link>
      </div>
    </div>
  );
}
