import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { destinations } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { ImageReveal } from "@/components/ui/image-reveal";

export default function DestinationsPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Destinations"
          title="The world, curated"
          description="Six regions, each home to a WOOSTAY collection."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.06}>
              <Link
                href={`/destinations/${d.slug}`}
                className="group relative block h-80 overflow-hidden rounded-2xl"
              >
                <ImageReveal className="absolute inset-0">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </ImageReveal>
                <div className="from-midnight/80 absolute inset-0 bg-gradient-to-t to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-champagne text-xs tracking-wider uppercase">
                    {d.country}
                  </p>
                  <h3 className="text-ivory mt-1 font-serif text-2xl">
                    {d.name}
                  </h3>
                  <p className="text-ivory/70 mt-2 max-w-xs text-sm">
                    {d.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
