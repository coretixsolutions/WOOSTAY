import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import {
  getHotel,
  getRoomsForHotel,
  getDiningForHotel,
  getSpaForHotel,
  getExperiencesForHotel,
  getDestination,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";

import { TiltCard } from "@/components/ui/tilt-card";
import { SmoothGallery } from "@/components/ui/smooth-gallery";
import { Hotel3DExperience } from "@/components/public/hotel-3d-experience";

export default async function HotelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hotel = getHotel(slug);
  if (!hotel) notFound();
  const dest = getDestination(hotel.destinationSlug);
  const rooms = getRoomsForHotel(slug);
  const dining = getDiningForHotel(slug);
  const spa = getSpaForHotel(slug);
  const experiences = getExperiencesForHotel(slug);

  return (
    <>
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <Parallax className="absolute inset-0" speed={0.15}>
          <Image
            src={hotel.images[0]}
            alt={hotel.name}
            fill
            priority
            className="scale-110 object-cover"
          />
        </Parallax>
        <div className="from-midnight/20 to-midnight/70 absolute inset-0 bg-gradient-to-b" />
        <div className="relative z-10 flex h-full items-end">
          <Container className="pb-12">
            <p className="text-champagne mb-3 text-xs tracking-[0.4em] uppercase">
              {hotel.location}
            </p>
            <h1 className="text-ivory font-serif text-5xl md:text-7xl">
              {hotel.name}
            </h1>
            <p className="text-ivory/80 mt-3 max-w-2xl">{hotel.tagline}</p>
          </Container>
        </div>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <SectionHeading title="The property" />
              <p className="text-foreground/80 mt-6 leading-relaxed">
                {hotel.longDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {hotel.amenities.map((a) => (
                  <Badge key={a} variant="muted">
                    {a}
                  </Badge>
                ))}
              </div>
            </Reveal>
            <div className="bg-surface-2 border-border h-fit rounded-2xl border p-6">
              <p className="text-muted text-xs tracking-wider uppercase">
                From
              </p>
              <p className="mt-1 font-serif text-4xl">
                {formatCurrency(hotel.priceFrom)}
                <span className="text-muted text-sm">/night</span>
              </p>
              <p className="text-muted mt-2 text-sm">
                Rating {hotel.rating} · {hotel.reviewCount} reviews
              </p>
              <Link
                href={`/book?hotel=${hotel.slug}`}
                className="bg-forest text-ivory hover:bg-forest-2 mt-6 block h-11 rounded-xl text-center text-sm leading-[44px] font-medium"
              >
                Check availability
              </Link>
              {dest && (
                <Link
                  href={`/search?destination=${encodeURIComponent(dest.name)}`}
                  className="border-border mt-3 block h-11 rounded-xl border text-center text-sm leading-[44px]"
                >
                  More stays in {dest.name}
                </Link>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-surface-2">
        <Container>
          <SectionHeading eyebrow="Gallery" title="The property in detail" />
          <div className="mt-10">
            <SmoothGallery
              items={hotel.images.map((src, i) => ({
                src,
                alt: `${hotel.name} image ${i + 1}`,
              }))}
            />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Immersive"
            title="Explore the property in 3D"
            description="A spatial tour of arrival, interiors, suites, wellness and dining."
          />
          <div className="mt-10">
            <Hotel3DExperience hotel={hotel} rooms={rooms} />
          </div>
        </Container>
      </Section>

      {rooms.length > 0 && (
        <Section className="bg-surface-2">
          <Container>
            <SectionHeading
              eyebrow="Rooms & suites"
              title="Choose your space"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {rooms.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.06}>
                  <TiltCard className="group block" maxTilt={4}>
                    <Link
                      href={`/rooms/${r.slug}`}
                      className="bg-surface border-border block overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                    >
                      <div className="relative h-52">
                        <Image
                          src={r.images[0]}
                          alt={r.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif text-xl">{r.name}</h3>
                        <p className="text-muted mt-1 text-sm">
                          {r.type} · {r.size} m² · {r.capacity} guests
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
              ))}
            </div>
          </Container>
        </Section>
      )}

      {dining.length > 0 && (
        <Section>
          <Container>
            <SectionHeading eyebrow="Dining" title="Tables at the property" />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {dining.map((d, i) => (
                <Reveal key={d.slug} delay={i * 0.05}>
                  <div
                    key={d.slug}
                    className="bg-surface-2 border-border overflow-hidden rounded-2xl border"
                  >
                    <div className="relative h-48">
                      <Image
                        src={d.image}
                        alt={d.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-xl">{d.name}</h3>
                      <p className="text-champagne mt-1 text-sm">{d.cuisine}</p>
                      <p className="text-muted mt-2 text-sm">{d.description}</p>
                      <p className="text-muted mt-3 text-xs">
                        {d.hours} · {d.dressCode}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {spa && (
        <Section className="bg-surface-2">
          <Container>
            <SectionHeading
              eyebrow="Wellness"
              title={spa.name}
              description={spa.description}
            />
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {spa.treatments.map((t) => (
                <Badge key={t} variant="muted" className="justify-center py-2">
                  {t}
                </Badge>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {experiences.length > 0 && (
        <Section>
          <Container>
            <SectionHeading eyebrow="Experiences" title="At this property" />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {experiences.map((e, i) => (
                <Reveal key={e.slug} delay={i * 0.05}>
                  <div
                    key={e.slug}
                    className="bg-surface-2 border-border overflow-hidden rounded-2xl border"
                  >
                    <div className="relative h-40">
                      <Image
                        src={e.image}
                        alt={e.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif text-lg">{e.name}</h3>
                      <p className="text-muted mt-1 text-xs">
                        {e.duration} · {formatCurrency(e.price)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
