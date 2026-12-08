import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { getReservations } from "@/lib/store";
import { getHotel, getRoom } from "@/lib/data";
import { formatDate, formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

export default function GuestDashboard() {
  const reservations = getReservations().filter((r) => r.guestId === "g-001");
  const upcoming = reservations.filter(
    (r) => r.status !== "CheckedOut" && r.status !== "Cancelled"
  );
  return (
    <div>
      <SectionHeading
        title="Welcome back, Eleanor"
        description="Your upcoming stays and services."
      />
      <Reveal>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="bg-surface border-border rounded-2xl border p-6">
            <p className="text-muted text-xs tracking-wider uppercase">
              Upcoming stays
            </p>
            <p className="mt-2 font-serif text-4xl">{upcoming.length}</p>
          </div>
          <div className="bg-surface border-border rounded-2xl border p-6">
            <p className="text-muted text-xs tracking-wider uppercase">
              Past stays
            </p>
            <p className="mt-2 font-serif text-4xl">
              {reservations.filter((r) => r.status === "CheckedOut").length}
            </p>
          </div>
          <div className="bg-surface border-border rounded-2xl border p-6">
            <p className="text-muted text-xs tracking-wider uppercase">
              Member tier
            </p>
            <p className="mt-2 font-serif text-4xl">Platinum</p>
          </div>
        </div>
      </Reveal>
      <h3 className="mt-10 mb-4 font-serif text-2xl">Upcoming reservations</h3>
      <Reveal delay={0.1}>
        <div className="space-y-3">
          {upcoming.length === 0 && (
            <p className="text-muted">
              No upcoming reservations.{" "}
              <Link href="/book" className="text-champagne underline">
                Book a stay
              </Link>
            </p>
          )}
          {upcoming.map((r) => {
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
                      variant={r.status === "Confirmed" ? "success" : "muted"}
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
      </Reveal>
      <div className="mt-8 flex gap-3">
        <Link
          href="/guest/concierge"
          className="bg-forest text-ivory h-11 rounded-full px-5 text-sm leading-[44px]"
        >
          New concierge request
        </Link>
        <Link
          href="/book"
          className="border-border h-11 rounded-full border px-5 text-sm leading-[44px]"
        >
          Book another stay
        </Link>
      </div>
    </div>
  );
}
