import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { rooms, getHotel } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { ImageReveal } from "@/components/ui/image-reveal";

export default function RoomsPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Rooms & suites"
          title="Every room, a destination"
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((r, i) => {
            const hotel = getHotel(r.hotelSlug);
            return (
              <Reveal key={r.slug} delay={i * 0.05}>
                <TiltCard className="group block" maxTilt={4}>
                  <Link
                    href={`/rooms/${r.slug}`}
                    className="bg-surface border-border block overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                  >
                    <div className="relative h-56">
                      <ImageReveal className="absolute inset-0">
                        <Image
                          src={r.images[0]}
                          alt={r.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </ImageReveal>
                    </div>
                    <div className="p-5">
                      <p className="text-champagne text-xs">{hotel?.name}</p>
                      <h3 className="mt-1 font-serif text-xl">{r.name}</h3>
                      <p className="text-muted mt-1 text-sm">
                        {r.type} · {r.size} m² · up to {r.capacity} guests
                      </p>
                      <p className="mt-3 font-medium">
                        {formatCurrency(r.price)}
                        <span className="text-muted text-xs font-normal">
                          {" "}
                          / night
                        </span>
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
