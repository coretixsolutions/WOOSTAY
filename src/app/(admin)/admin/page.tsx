import { getReservations } from "@/lib/store";
import { getRoomStatuses } from "@/lib/store";
import { hotels } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/ui/reveal";

export default function AdminOverview() {
  const reservations = getReservations();
  const roomStatuses = getRoomStatuses();
  const totalRevenue = reservations.reduce((s, r) => s + r.total, 0);
  const occupancy = Math.round(
    (roomStatuses.filter((r) => r.status === "Occupied").length /
      roomStatuses.length) *
      100
  );
  return (
    <div>
      <SectionHeading
        title="Overview"
        description="Operational snapshot (demo data)."
      />
      <Reveal>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="bg-surface border-border rounded-2xl border p-6">
            <p className="text-muted text-xs tracking-wider uppercase">
              Reservations
            </p>
            <p className="mt-2 font-serif text-4xl">{reservations.length}</p>
          </div>
          <div className="bg-surface border-border rounded-2xl border p-6">
            <p className="text-muted text-xs tracking-wider uppercase">
              Revenue (demo)
            </p>
            <p className="mt-2 font-serif text-4xl">
              {formatCurrency(totalRevenue)}
            </p>
          </div>
          <div className="bg-surface border-border rounded-2xl border p-6">
            <p className="text-muted text-xs tracking-wider uppercase">
              Occupancy
            </p>
            <p className="mt-2 font-serif text-4xl">{occupancy}%</p>
          </div>
          <div className="bg-surface border-border rounded-2xl border p-6">
            <p className="text-muted text-xs tracking-wider uppercase">
              Properties
            </p>
            <p className="mt-2 font-serif text-4xl">{hotels.length}</p>
          </div>
        </div>
      </Reveal>
      {/* Revenue by property bar chart */}
      <Reveal delay={0.1}>
        <div className="bg-surface border-border mt-10 rounded-2xl border p-6">
          <h3 className="mb-4 font-serif text-xl">Revenue by property</h3>
          <div className="space-y-3">
            {hotels.slice(0, 6).map((h) => {
              const rev = reservations
                .filter((r) => r.hotelSlug === h.slug)
                .reduce((s, r) => s + r.total, 0);
              const max = Math.max(
                ...hotels.map((hh) =>
                  reservations
                    .filter((r) => r.hotelSlug === hh.slug)
                    .reduce((s, r) => s + r.total, 0)
                ),
                1
              );
              return (
                <div key={h.slug}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{h.name}</span>
                    <span>{formatCurrency(rev)}</span>
                  </div>
                  <div className="bg-surface-2 h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-forest h-full"
                      style={{ width: `${(rev / max) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="bg-surface border-border rounded-2xl border p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-xl">Recent reservations</h3>
            <Link href="/admin/reservations" className="text-champagne text-sm">
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {reservations.slice(0, 5).map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between text-sm"
              >
                <div>
                  <p className="font-medium">{r.guestName}</p>
                  <p className="text-muted text-xs">
                    {r.hotelSlug} · {r.checkIn}
                  </p>
                </div>
                <span className="bg-surface-2 border-border rounded-full border px-2 py-1 text-xs">
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-surface border-border rounded-2xl border p-6">
          <h3 className="mb-4 font-serif text-xl">Room status</h3>
          <div className="grid grid-cols-2 gap-3">
            {["Clean", "Dirty", "Occupied", "Maintenance", "Inspected"].map(
              (s) => (
                <div
                  key={s}
                  className="bg-surface-2 rounded-xl p-3 text-center"
                >
                  <p className="font-serif text-2xl">
                    {roomStatuses.filter((r) => r.status === s).length}
                  </p>
                  <p className="text-muted text-xs">{s}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
