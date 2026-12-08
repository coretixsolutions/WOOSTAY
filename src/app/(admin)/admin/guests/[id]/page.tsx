import { notFound } from "next/navigation";
import { guests, getHotel, getRoom } from "@/lib/data";
import { getReservations } from "@/lib/store";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatCurrency } from "@/lib/utils";

export default async function GuestDetailAdmin({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const guest = guests.find((g) => g.id === id);
  if (!guest) notFound();
  const reservations = getReservations().filter((r) => r.guestId === guest.id);
  return (
    <div>
      <SectionHeading
        title={guest.name}
        description={`${guest.email} · ${guest.phone}`}
      />
      <div className="mt-6">
        <Badge variant="warning">{guest.tier}</Badge>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {guest.preferences.map((p) => (
          <Badge key={p} variant="muted">
            {p}
          </Badge>
        ))}
      </div>
      <h3 className="mt-10 mb-4 font-serif text-2xl">Reservations</h3>
      <div className="space-y-3">
        {reservations.map((r) => (
          <div
            key={r.id}
            className="bg-surface border-border flex items-center justify-between rounded-2xl border p-4"
          >
            <div>
              <p className="font-medium">{getHotel(r.hotelSlug)?.name}</p>
              <p className="text-muted text-sm">
                {getRoom(r.roomSlug)?.name} · {formatDate(r.checkIn)} →{" "}
                {formatDate(r.checkOut)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm">{r.status}</p>
              <p className="text-muted text-sm">{formatCurrency(r.total)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
