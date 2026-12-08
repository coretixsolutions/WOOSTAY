import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { getDestination, getHotelsForDestination } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";
import { ImageReveal } from "@/components/ui/image-reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { SectionTransition } from "@/components/ui/section-transition";

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestination(slug);
  if (!dest) notFound();
  const hotels = getHotelsForDestination(slug);
  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <Parallax className="absolute inset-0" speed={0.15}>
          <Image
            src={dest.image}
            alt={dest.name}
            fill
            priority
            className="scale-110 object-cover"
          />
        </Parallax>
        <div className="from-midnight/20 to-midnight/70 absolute inset-0 bg-gradient-to-b" />
        <div className="relative z-10 flex h-full items-end">
          <Container className="pb-12">
            <Reveal>
              <p className="text-champagne mb-3 text-xs tracking-[0.4em] uppercase">
                {dest.country} · {dest.region}
              </p>
              <h1 className="text-ivory font-serif text-5xl md:text-7xl">
                {dest.name}
              </h1>
            </Reveal>
          </Container>
        </div>
      </section>
      <Section>
        <Container>
          <Reveal>
            <p className="text-foreground/80 max-w-3xl text-lg leading-relaxed">
              {dest.longDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {dest.highlights.map((h) => (
                <span
                  key={h}
                  className="bg-surface-2 border-border rounded-full border px-4 py-2 text-sm"
                >
                  {h}
                </span>
              ))}
            </div>
            <Link
              href={`/search?destination=${encodeURIComponent(dest.name)}`}
              className="bg-forest text-ivory hover:bg-forest-2 mt-8 inline-flex h-11 items-center rounded-full px-6 text-sm font-medium transition-colors"
            >
              Explore stays in {dest.name}
            </Link>
          </Reveal>
        </Container>
      </Section>
      <SectionTransition variant="diamond" />
      <Section className="bg-surface-2">
        <Container>
          <SectionHeading eyebrow="Properties" title={`Stay in ${dest.name}`} />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {hotels.map((h, i) => (
              <Reveal key={h.slug} delay={i * 0.06}>
                <TiltCard className="group block" maxTilt={4}>
                  <Link
                    href={`/hotels/${h.slug}`}
                    className="bg-surface border-border block overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <ImageReveal className="absolute inset-0">
                        <Image
                          src={h.images[0]}
                          alt={h.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </ImageReveal>
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-xl">{h.name}</h3>
                      <p className="text-muted mt-1 text-sm">
                        {h.location} · from {h.priceFrom} USD
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
