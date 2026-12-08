import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { getReservations } from "@/lib/store";
import { getHotel, getRoom } from "@/lib/data";
import { formatDate, formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function GuestReservations() {
  const reservations = getReservations().filter((r) => r.guestId === "g-001");
  return (
    <div>
      <SectionHeading title="Your reservations" />
      <div className="mt-8 space-y-3">
        {reservations.map((r) => {
          const hotel = getHotel(r.hotelSlug);
          const room = getRoom(r.roomSlug);
          return (
            <Link
              key={r.id}
              href={`/guest/reservations/${r.id}`}
              className="bg-surface border-border block rounded-2xl border p-5 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg">{hotel?.name}</h4>
                  <p className="text-muted text-sm">
                    {room?.name} · {formatDate(r.checkIn)} →{" "}
                    {formatDate(r.checkOut)}
                  </p>
                </div>
                <div className="text-right">
                  <Badge
                    variant={
                      r.status === "Confirmed"
                        ? "success"
                        : r.status === "CheckedOut"
                          ? "muted"
                          : "warning"
                    }
                  >
                    {r.status}
                  </Badge>
                  <p className="mt-1 text-sm">{formatCurrency(r.total)}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
