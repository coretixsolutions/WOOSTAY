import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { hotels } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { Spotlight } from "@/components/ui/spotlight";
import { ImageReveal } from "@/components/ui/image-reveal";

export default function HotelsPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Collection"
          title="Hotels & resorts"
          description="Our portfolio of cinematic properties across the world."
        />
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hotels.map((h, i) => (
            <Reveal key={h.slug} delay={i * 0.05}>
              <TiltCard className="group block" maxTilt={4}>
                <Spotlight className="overflow-hidden rounded-2xl">
                  <Link href={`/hotels/${h.slug}`} className="block">
                    <div className="relative h-64 overflow-hidden rounded-2xl">
                      <ImageReveal className="absolute inset-0">
                        <Image
                          src={h.images[0]}
                          alt={h.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </ImageReveal>
                    </div>
                    <div className="mt-4 flex items-start justify-between">
                      <div>
                        <h3 className="font-serif text-xl">{h.name}</h3>
                        <p className="text-muted mt-1 text-sm">{h.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-muted text-xs">From</p>
                        <p className="font-medium">
                          {formatCurrency(h.priceFrom)}
                        </p>
                      </div>
                    </div>
                  </Link>
                </Spotlight>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
