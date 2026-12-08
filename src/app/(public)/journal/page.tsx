import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { journal } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { ImageReveal } from "@/components/ui/image-reveal";
import { CinematicReveal } from "@/components/ui/cinematic-reveal";

export default function JournalPage() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Journal"
            title="Stories from the collection"
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {journal.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <div className="relative h-64 overflow-hidden rounded-2xl">
                  <ImageReveal className="absolute inset-0">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </ImageReveal>
                </div>
                <CinematicReveal variant="fade" delay={0.1}>
                  <p className="text-champagne mt-4 text-xs tracking-wider uppercase">
                    {p.category} · {p.date}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl">{p.title}</h3>
                  <p className="text-muted mt-2 text-sm">{p.excerpt}</p>
                </CinematicReveal>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
