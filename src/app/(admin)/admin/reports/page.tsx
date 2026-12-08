import { getReservations } from "@/lib/store";
import { getRoomStatuses } from "@/lib/store";

import { formatCurrency } from "@/lib/utils";
import { SectionHeading } from "@/components/layout/section-heading";

export default function AdminReports() {
  const reservations = getReservations();
  const roomStatuses = getRoomStatuses();
  const totalRevenue = reservations.reduce((s, r) => s + r.total, 0);
  const avgStay = reservations.length
    ? (
        reservations.reduce((s, r) => {
          const a = new Date(r.checkIn),
            b = new Date(r.checkOut);
          return s + (b.getTime() - a.getTime()) / 86400000;
        }, 0) / reservations.length
      ).toFixed(1)
    : "0";
  return (
    <div>
      <SectionHeading title="Reports & analytics" />
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="bg-surface border-border rounded-2xl border p-6">
          <p className="text-muted text-xs tracking-wider uppercase">
            Total revenue
          </p>
          <p className="mt-2 font-serif text-3xl">
            {formatCurrency(totalRevenue)}
          </p>
        </div>
        <div className="bg-surface border-border rounded-2xl border p-6">
          <p className="text-muted text-xs tracking-wider uppercase">
            Avg. stay (nights)
          </p>
          <p className="mt-2 font-serif text-3xl">{avgStay}</p>
        </div>
        <div className="bg-surface border-border rounded-2xl border p-6">
          <p className="text-muted text-xs tracking-wider uppercase">
            Occupancy
          </p>
          <p className="mt-2 font-serif text-3xl">
            {Math.round(
              (roomStatuses.filter((r) => r.status === "Occupied").length /
                roomStatuses.length) *
                100
            )}
            %
          </p>
        </div>
      </div>
      <div className="bg-surface border-border mt-8 rounded-2xl border p-6">
        <h3 className="mb-4 font-serif text-xl">Reservations by status</h3>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {["Confirmed", "CheckedIn", "CheckedOut", "Cancelled"].map((s) => (
            <div key={s} className="bg-surface-2 rounded-xl p-3 text-center">
              <p className="font-serif text-2xl">
                {reservations.filter((r) => r.status === s).length}
              </p>
              <p className="text-muted text-xs">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
