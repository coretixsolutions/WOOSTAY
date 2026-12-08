import { SectionHeading } from "@/components/layout/section-heading";
import { Input } from "@/components/ui/input";

export default function AdminSettings() {
  return (
    <div>
      <SectionHeading
        title="Settings"
        description="Property and account settings (demo)."
      />
      <div className="bg-surface border-border mt-8 max-w-lg space-y-4 rounded-2xl border p-6">
        <div>
          <label htmlFor="setting-name" className="text-muted text-sm">
            Property name
          </label>
          <Input id="setting-name" defaultValue="WOOSTAY Collection" />
        </div>
        <div>
          <label htmlFor="setting-email" className="text-muted text-sm">
            Contact email
          </label>
          <Input
            id="setting-email"
            type="email"
            defaultValue="hello@woostay.com"
          />
        </div>
        <div>
          <label htmlFor="setting-currency" className="text-muted text-sm">
            Currency
          </label>
          <Input id="setting-currency" defaultValue="USD" />
        </div>
        <button className="bg-forest text-ivory h-11 rounded-full px-6 text-sm">
          Save changes (demo)
        </button>
      </div>
    </div>
  );
}
