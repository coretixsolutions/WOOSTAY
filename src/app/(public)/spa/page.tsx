import Image from "next/image";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { spas, getHotel } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { ImageReveal } from "@/components/ui/image-reveal";
import { TiltCard } from "@/components/ui/tilt-card";

export default function SpaPage() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Wellness"
            title="Sanctuaries of stillness"
            description="Spas and onsen rooted in place."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {spas.map((s, i) => {
            const hotel = getHotel(s.hotelSlug);
            return (
              <Reveal key={s.slug} delay={i * 0.06}>
                <TiltCard className="bg-surface border-border overflow-hidden rounded-2xl border">
                  <div className="relative h-60 overflow-hidden">
                    <ImageReveal className="absolute inset-0">
                      <Image
                        src={s.image}
                        alt={s.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </ImageReveal>
                  </div>
                  <div className="p-6">
                    <p className="text-champagne text-xs">{hotel?.name}</p>
                    <h3 className="mt-1 font-serif text-2xl">{s.name}</h3>
                    <p className="text-muted mt-2 text-sm">{s.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.treatments.map((t) => (
                        <Badge key={t} variant="muted">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
