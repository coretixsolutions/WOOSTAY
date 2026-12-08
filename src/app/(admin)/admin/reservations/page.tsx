import Link from "next/link";
import { getReservations } from "@/lib/store";
import { getHotel } from "@/lib/data";
import { formatDate, formatCurrency } from "@/lib/utils";
import { SectionHeading } from "@/components/layout/section-heading";

export default function AdminReservations() {
  const reservations = getReservations();
  return (
    <div>
      <SectionHeading
        title="Reservations"
        description="All reservations (demo)."
      />
      <div className="bg-surface border-border mt-8 overflow-hidden rounded-2xl border">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted text-xs tracking-wider uppercase">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Guest</th>
              <th className="p-4 text-left">Property</th>
              <th className="p-4 text-left">Dates</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r) => {
              const hotel = getHotel(r.hotelSlug);
              return (
                <tr
                  key={r.id}
                  className="border-border hover:bg-surface-2 border-t"
                >
                  <td className="p-4">
                    <Link
                      href={`/admin/reservations/${r.id}`}
                      className="text-champagne"
                    >
                      {r.id}
                    </Link>
                  </td>
                  <td className="p-4">{r.guestName}</td>
                  <td className="p-4">{hotel?.name}</td>
                  <td className="text-muted p-4">
                    {formatDate(r.checkIn)} → {formatDate(r.checkOut)}
                  </td>
                  <td className="p-4">{r.status}</td>
                  <td className="p-4 text-right">{formatCurrency(r.total)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
