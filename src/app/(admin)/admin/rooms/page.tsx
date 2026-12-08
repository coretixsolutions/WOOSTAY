import { rooms, getHotel } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { SectionHeading } from "@/components/layout/section-heading";

export default function AdminRooms() {
  return (
    <div>
      <SectionHeading
        title="Rooms & room types"
        description="All room inventory (demo)."
      />
      <div className="bg-surface border-border mt-8 overflow-hidden rounded-2xl border">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted text-xs tracking-wider uppercase">
            <tr>
              <th className="p-4 text-left">Room</th>
              <th className="p-4 text-left">Property</th>
              <th className="p-4 text-left">Type</th>
              <th className="p-4 text-left">Capacity</th>
              <th className="p-4 text-right">Rate</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((r) => (
              <tr key={r.slug} className="border-border border-t">
                <td className="p-4">{r.name}</td>
                <td className="text-muted p-4">
                  {getHotel(r.hotelSlug)?.name}
                </td>
                <td className="p-4">{r.type}</td>
                <td className="p-4">{r.capacity}</td>
                <td className="p-4 text-right">{formatCurrency(r.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
