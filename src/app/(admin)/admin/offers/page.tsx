import { offers, getHotel } from "@/lib/data";
import { SectionHeading } from "@/components/layout/section-heading";

export default function AdminOffers() {
  return (
    <div>
      <SectionHeading title="Offers & packages" />
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {offers.map((o) => (
          <div
            key={o.slug}
            className="bg-surface border-border rounded-2xl border p-5"
          >
            <p className="text-champagne text-xs tracking-wider uppercase">
              {o.discount}
            </p>
            <h3 className="mt-1 font-serif text-xl">{o.title}</h3>
            <p className="text-muted mt-2 text-sm">{o.description}</p>
            <p className="text-muted mt-3 text-xs">
              Code {o.code} · until {o.validUntil}
              {o.hotelSlug ? ` · ${getHotel(o.hotelSlug)?.name}` : ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
