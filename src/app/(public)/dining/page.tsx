import Image from "next/image";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { dining, getHotel } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { ImageReveal } from "@/components/ui/image-reveal";
import { TiltCard } from "@/components/ui/tilt-card";

export default function DiningPage() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Dining"
            title="Tables worth the journey"
            description="From cliffside seafood to kaiseki and farm-to-table."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dining.map((d, i) => {
            const hotel = getHotel(d.hotelSlug);
            return (
              <Reveal key={d.slug} delay={i * 0.05}>
                <TiltCard className="bg-surface border-border overflow-hidden rounded-2xl border">
                  <div className="relative h-52 overflow-hidden">
                    <ImageReveal className="absolute inset-0">
                      <Image
                        src={d.image}
                        alt={d.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </ImageReveal>
                  </div>
                  <div className="p-5">
                    <p className="text-champagne text-xs">{hotel?.name}</p>
                    <h3 className="mt-1 font-serif text-xl">{d.name}</h3>
                    <p className="text-champagne/80 mt-1 text-sm">
                      {d.cuisine}
                    </p>
                    <p className="text-muted mt-2 text-sm">{d.description}</p>
                    <p className="text-muted mt-3 text-xs">
                      {d.hours} · {d.dressCode}
                    </p>
                    <p className="text-muted text-xs">Chef {d.chef}</p>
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
