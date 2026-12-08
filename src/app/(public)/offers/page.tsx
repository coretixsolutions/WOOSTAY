import Image from "next/image";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { offers, getHotel } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { ImageReveal } from "@/components/ui/image-reveal";
import { Spotlight } from "@/components/ui/spotlight";

export default function OffersPage() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Offers"
            title="Curated privileges"
            description="Exclusive packages and seasonal privileges."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {offers.map((o, i) => {
            const hotel = o.hotelSlug ? getHotel(o.hotelSlug) : undefined;
            return (
              <Reveal key={o.slug} delay={i * 0.06}>
                <Spotlight className="bg-surface border-border flex items-center gap-5 rounded-2xl border p-5">
                  <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl">
                    <ImageReveal className="absolute inset-0">
                      <Image
                        src={o.image}
                        alt={o.title}
                        fill
                        className="object-cover"
                      />
                    </ImageReveal>
                  </div>
                  <div>
                    <p className="text-champagne text-xs tracking-wider uppercase">
                      {o.discount}
                    </p>
                    <h3 className="mt-1 font-serif text-xl">{o.title}</h3>
                    <p className="text-muted mt-1 text-sm">{o.description}</p>
                    <p className="text-muted mt-2 text-xs">
                      Code: {o.code} · Valid until {o.validUntil}
                      {hotel ? ` · ${hotel.name}` : ""}
                    </p>
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
