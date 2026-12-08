import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";
import { Magnetic } from "@/components/ui/magnetic";
import { ImageReveal } from "@/components/ui/image-reveal";
import { BlueprintReveal } from "@/components/ui/blueprint-reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { Spotlight } from "@/components/ui/spotlight";
import { TextReveal } from "@/components/ui/text-reveal";
import { ParticleField } from "@/components/ui/particle-field";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { SectionTransition } from "@/components/ui/section-transition";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import {
  getFeaturedHotels,
  getFeaturedRooms,
  offers,
  journal,
  experiences,
  destinations,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const heroImg = "/images/hotels/villa-serena-amalfi-1.jpg";

export default function Home() {
  const featuredHotels = getFeaturedHotels().slice(0, 4);
  const featuredRooms = getFeaturedRooms().slice(0, 3);
  return (
    <>
      {/* Hero */}
      <section className="relative h-[92vh] min-h-[640px] overflow-hidden">
        <Parallax className="absolute inset-0" speed={0.18}>
          <Image
            src={heroImg}
            alt="WOOSTAY luxury resort"
            fill
            priority
            className="scale-110 object-cover"
          />
        </Parallax>
        <div className="from-midnight/30 via-midnight/10 to-midnight/70 absolute inset-0 bg-gradient-to-b" />
        <ParticleField
          className="absolute inset-0 z-[1] opacity-60"
          density={0.9}
        />
        <div className="relative z-10 flex h-full flex-col justify-end">
          <Container className="pb-16 md:pb-24">
            <Reveal>
              <p className="text-champagne mb-4 text-xs tracking-[0.4em] uppercase">
                WOOSTAY Collection
              </p>
              <h1 className="text-ivory max-w-4xl font-serif text-5xl leading-[0.95] md:text-7xl lg:text-8xl">
                <TextReveal
                  text="Beyond the ordinary."
                  mode="word"
                  stagger={0.08}
                />
                <br />
                <TextReveal
                  text="Into the extraordinary."
                  mode="word"
                  stagger={0.08}
                />
              </h1>
              <p className="text-ivory/80 mt-6 max-w-xl text-base leading-relaxed md:text-lg">
                A portfolio of cinematic hotels and resorts across the
                world&apos;s most beautiful coastlines, mountains and islands.
              </p>
            </Reveal>
            {/* Booking search */}
            <Reveal delay={0.15}>
              <form
                action="/search"
                method="get"
                className="bg-ivory/95 mt-10 grid max-w-5xl grid-cols-1 gap-3 rounded-2xl p-4 shadow-xl backdrop-blur md:grid-cols-6 md:p-5"
              >
                <div className="md:col-span-1">
                  <label
                    htmlFor="search-destination"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Destination
                  </label>
                  <input
                    id="search-destination"
                    name="destination"
                    type="text"
                    placeholder="Maldives, Kyoto, Amalfi…"
                    className="text-foreground mt-1 w-full bg-transparent text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="search-checkin"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Check-in
                  </label>
                  <input
                    id="search-checkin"
                    type="date"
                    name="checkIn"
                    className="mt-1 w-full bg-transparent text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="search-checkout"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Check-out
                  </label>
                  <input
                    id="search-checkout"
                    type="date"
                    name="checkOut"
                    className="mt-1 w-full bg-transparent text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="search-guests"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Guests
                  </label>
                  <select
                    id="search-guests"
                    name="adults"
                    defaultValue="2"
                    className="mt-1 w-full bg-transparent text-sm focus:outline-none"
                  >
                    <option value="1">1 adult</option>
                    <option value="2">2 adults</option>
                    <option value="3">3 adults</option>
                    <option value="4">4 adults</option>
                    <option value="6">6 adults</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="search-rooms"
                    className="text-muted text-xs tracking-wider uppercase"
                  >
                    Rooms
                  </label>
                  <select
                    id="search-rooms"
                    name="rooms"
                    defaultValue="1"
                    className="mt-1 w-full bg-transparent text-sm focus:outline-none"
                  >
                    <option value="1">1 room</option>
                    <option value="2">2 rooms</option>
                    <option value="3">3 rooms</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <Magnetic className="w-full" strength={0.25}>
                    <button
                      type="submit"
                      className="bg-forest text-ivory hover:bg-forest-2 h-11 w-full rounded-xl text-sm font-medium transition-colors"
                    >
                      Search stays
                    </button>
                  </Magnetic>
                </div>
              </form>
            </Reveal>
          </Container>
        </div>
      </section>

      <SectionTransition variant="diamond" />
      {/* Signature stats */}
      <Section className="bg-midnight text-ivory">
        <Container>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: 12, suffix: "", label: "Signature properties" },
              { value: 6, suffix: "", label: "Curated destinations" },
              { value: 24, suffix: "/7", label: "Concierge care" },
              { value: 98, suffix: "%", label: "Guest satisfaction" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="text-center">
                  <p className="text-champagne font-serif text-4xl md:text-5xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-ivory/70 mt-2 text-sm">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <SectionTransition />
      {/* Featured destinations */}
      <Section className="bg-surface-2">
        <Container>
          <SectionHeading
            eyebrow="Destinations"
            title="Where will you wake up?"
            description="Six signature regions, each with its own WOOSTAY collection."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "amalfi-coast",
              "kyoto",
              "maldives",
              "swiss-alps",
              "santorini",
              "bali",
            ].map((slug, i) => {
              const d = destinations.find((x) => x.slug === slug)!;
              return (
                <Reveal key={slug} delay={i * 0.05}>
                  <Link
                    href={`/destinations/${slug}`}
                    className="group relative block h-72 overflow-hidden rounded-2xl"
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
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Featured hotels */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Collection"
            title="Signature properties"
            description="Our most celebrated hotels and resorts."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredHotels.map((h, i) => (
              <Reveal key={h.slug} delay={i * 0.08}>
                <TiltCard className="group block" maxTilt={5}>
                  <Spotlight className="overflow-hidden rounded-2xl">
                    <Link href={`/hotels/${h.slug}`} className="block">
                      <div className="relative h-80 overflow-hidden rounded-2xl">
                        <Image
                          src={h.images[0]}
                          alt={h.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="from-midnight/40 absolute inset-0 bg-gradient-to-t to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>
                      <div className="mt-4 flex items-start justify-between">
                        <div>
                          <h3 className="font-serif text-2xl">{h.name}</h3>
                          <p className="text-muted mt-1 text-sm">
                            {h.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-muted text-xs">From</p>
                          <p className="text-lg font-medium">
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

      {/* Signature rooms */}
      <Section className="bg-surface-2">
        <Container>
          <SectionHeading eyebrow="Suites" title="Rooms worth travelling for" />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredRooms.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08}>
                <Link
                  href={`/rooms/${r.slug}`}
                  className="group bg-surface border-border block overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                >
                  <div className="relative h-56">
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
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Dining + wellness */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-96 overflow-hidden rounded-2xl">
                <Image
                  src="/images/dining/serena-ristorante.jpg"
                  alt="Dining"
                  fill
                  className="object-cover"
                />
                <div className="from-midnight/80 absolute inset-0 bg-gradient-to-t to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <p className="text-champagne text-xs tracking-wider uppercase">
                    Dining
                  </p>
                  <h3 className="text-ivory mt-2 font-serif text-3xl">
                    Tables worth the journey
                  </h3>
                  <Link
                    href="/dining"
                    className="text-ivory/90 mt-4 inline-block text-sm underline underline-offset-4"
                  >
                    Explore dining →
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative h-96 overflow-hidden rounded-2xl">
                <Image
                  src="/images/spa/serena-spa.jpg"
                  alt="Wellness"
                  fill
                  className="object-cover"
                />
                <div className="from-midnight/80 absolute inset-0 bg-gradient-to-t to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <p className="text-champagne text-xs tracking-wider uppercase">
                    Wellness
                  </p>
                  <h3 className="text-ivory mt-2 font-serif text-3xl">
                    Sanctuaries of stillness
                  </h3>
                  <Link
                    href="/spa"
                    className="text-ivory/90 mt-4 inline-block text-sm underline underline-offset-4"
                  >
                    Explore wellness →
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Experiences */}
      <Section className="bg-surface-2">
        <Container>
          <SectionHeading
            eyebrow="Experiences"
            title="Moments that stay with you"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
            {experiences.slice(0, 4).map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.06}>
                <div className="group">
                  <div className="relative h-48 overflow-hidden rounded-2xl">
                    <Image
                      src={e.image}
                      alt={e.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-lg">{e.name}</h3>
                  <p className="text-muted mt-1 text-xs">
                    {e.duration} · {formatCurrency(e.price)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/experiences"
              className="text-champagne text-sm underline underline-offset-4"
            >
              View all experiences →
            </Link>
          </div>
        </Container>
      </Section>

      {/* Offers */}
      <Section>
        <Container>
          <SectionHeading eyebrow="Offers" title="Curated privileges" />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {offers.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.08}>
                <div className="bg-surface-2 border-border flex items-center gap-5 rounded-2xl border p-5">
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={o.image}
                      alt={o.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-champagne text-xs tracking-wider uppercase">
                      {o.discount}
                    </p>
                    <h3 className="mt-1 font-serif text-xl">{o.title}</h3>
                    <p className="text-muted mt-1 text-sm">{o.description}</p>
                    <p className="text-muted mt-2 text-xs">Code: {o.code}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Brand story */}
      <Section className="bg-midnight text-ivory">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <BlueprintReveal className="relative h-[500px] overflow-hidden rounded-2xl">
                <Image
                  src="/images/hotels/palazzo-mare-1.jpg"
                  alt="Brand"
                  fill
                  className="object-cover"
                />
              </BlueprintReveal>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-champagne mb-4 text-xs tracking-[0.4em] uppercase">
                Our story
              </p>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">
                Hospitality as an art form.
              </h2>
              <p className="text-ivory/75 mt-6 leading-relaxed">
                WOOSTAY is a fictional luxury hospitality brand created to
                demonstrate Coretix Solutions&apos; ability to design and
                develop sophisticated digital experiences. Every property in our
                collection is imagined, yet crafted with the care of a real one.
              </p>
              <p className="text-ivory/75 mt-4 leading-relaxed">
                From cliffside villas to overwater sanctuaries, we pursue one
                idea: that travel should feel personal, unhurried and quietly
                extraordinary.
              </p>
              <Link
                href="/about"
                className="text-champagne mt-8 inline-block text-sm underline underline-offset-4"
              >
                Read our story →
              </Link>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Journal */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Journal"
            title="Stories from the collection"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {journal.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <Link href={`/journal/${p.slug}`} className="group block">
                  <div className="relative h-44 overflow-hidden rounded-2xl">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-champagne mt-3 text-xs tracking-wider uppercase">
                    {p.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg">{p.title}</h3>
                  <p className="text-muted mt-1 line-clamp-2 text-sm">
                    {p.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
