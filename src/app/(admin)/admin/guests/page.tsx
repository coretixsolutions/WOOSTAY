import Link from "next/link";
import { guests } from "@/lib/data";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";

export default function AdminGuests() {
  return (
    <div>
      <SectionHeading title="Guest directory" />
      <div className="bg-surface border-border mt-8 overflow-hidden rounded-2xl border">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted text-xs tracking-wider uppercase">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Tier</th>
              <th className="p-4 text-left">Reservations</th>
            </tr>
          </thead>
          <tbody>
            {guests.map((g) => (
              <tr
                key={g.id}
                className="border-border hover:bg-surface-2 border-t"
              >
                <td className="p-4">
                  <Link
                    href={`/admin/guests/${g.id}`}
                    className="text-champagne"
                  >
                    {g.name}
                  </Link>
                </td>
                <td className="text-muted p-4">{g.email}</td>
                <td className="p-4">
                  <Badge variant="warning">{g.tier}</Badge>
                </td>
                <td className="p-4">{g.reservations.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
