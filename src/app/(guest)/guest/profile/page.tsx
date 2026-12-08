import { SectionHeading } from "@/components/layout/section-heading";
import { guests, DEMO_GUEST_ID } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function GuestProfile() {
  const guest = guests.find((g) => g.id === DEMO_GUEST_ID)!;
  return (
    <div>
      <SectionHeading
        title="Your profile"
        description="Demo account (fictional)."
      />
      <div className="bg-surface border-border mt-8 max-w-lg space-y-3 rounded-2xl border p-6 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Name</span>
          <span>{guest.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Email</span>
          <span>{guest.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Phone</span>
          <span>{guest.phone}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">Tier</span>
          <Badge variant="warning">{guest.tier}</Badge>
        </div>
        <div className="border-border border-t pt-3">
          <p className="text-muted mb-2">Preferences</p>
          <div className="flex flex-wrap gap-2">
            {guest.preferences.map((p) => (
              <Badge key={p} variant="muted">
                {p}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
