import Image from "next/image";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { experiences, getHotel } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { ImageReveal } from "@/components/ui/image-reveal";
import { TiltCard } from "@/components/ui/tilt-card";

export default function ExperiencesPage() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Experiences"
            title="Moments that stay with you"
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((e, i) => {
            const hotel = e.hotelSlug ? getHotel(e.hotelSlug) : undefined;
            return (
              <Reveal key={e.slug} delay={i * 0.05}>
                <TiltCard className="bg-surface border-border overflow-hidden rounded-2xl border">
                  <div className="relative h-48 overflow-hidden">
                    <ImageReveal className="absolute inset-0">
                      <Image
                        src={e.image}
                        alt={e.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </ImageReveal>
                  </div>
                  <div className="p-5">
                    <p className="text-champagne text-xs tracking-wider uppercase">
                      {e.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl">{e.name}</h3>
                    <p className="text-muted mt-2 text-sm">{e.description}</p>
                    <p className="text-muted mt-3 text-xs">
                      {e.duration} · {formatCurrency(e.price)}
                      {hotel ? ` · ${hotel.name}` : ""}
                    </p>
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
