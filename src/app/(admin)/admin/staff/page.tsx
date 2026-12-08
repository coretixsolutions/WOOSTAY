import { staff, getHotel } from "@/lib/data";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";

export default function StaffPage() {
  return (
    <div>
      <SectionHeading title="Staff directory" />
      <div className="bg-surface border-border mt-8 overflow-hidden rounded-2xl border">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-muted text-xs tracking-wider uppercase">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Property</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id} className="border-border border-t">
                <td className="p-4">
                  {s.name}
                  <div className="text-muted text-xs">{s.email}</div>
                </td>
                <td className="p-4">{s.role}</td>
                <td className="text-muted p-4">
                  {getHotel(s.hotelSlug)?.name}
                </td>
                <td className="p-4">
                  <Badge variant={s.status === "Active" ? "success" : "muted"}>
                    {s.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
