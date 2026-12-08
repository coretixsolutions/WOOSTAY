import Image from "next/image";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { BlueprintReveal } from "@/components/ui/blueprint-reveal";

export default function AboutPage() {
  return (
    <>
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="About"
              title="WOOSTAY"
              description="A fictional luxury hospitality brand by Coretix Solutions."
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <BlueprintReveal className="relative h-[420px] overflow-hidden rounded-2xl">
              <Image
                src="/images/hotels/palazzo-mare-1.jpg"
                alt="About"
                fill
                className="object-cover"
              />
            </BlueprintReveal>
            <Reveal delay={0.1}>
              <div className="text-foreground/80 space-y-4 leading-relaxed">
                <p>
                  WOOSTAY exists to demonstrate Coretix Solutions&apos; ability
                  to design and develop sophisticated digital experiences and
                  business platforms for the hospitality industry.
                </p>
                <p>
                  Every property, guest and reservation in this experience is
                  fictional. The platform showcases a public luxury website, a
                  simulated booking journey, a guest portal and a hotel
                  management interface — all within one coherent product.
                </p>
                <p>
                  Our creative direction is cinematic luxury hospitality:
                  architectural elegance, editorial layouts, generous whitespace
                  and restrained, purposeful motion.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
