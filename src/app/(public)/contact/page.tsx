import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Input, Textarea } from "@/components/ui/input";
import { Reveal } from "@/components/ui/reveal";

export default function ContactPage() {
  return (
    <Section>
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="We'd love to hear from you"
                description="Enquiries, partnerships and press."
              />
              <div className="text-foreground/80 mt-8 space-y-4">
                <p>
                  <strong>Email:</strong> hello@woostay.com (demo)
                </p>
                <p>
                  <strong>Phone:</strong> +1 555 0100 (demo)
                </p>
                <p>
                  <strong>Address:</strong> 12 Meridian Lane, London (demo)
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <form className="space-y-4" aria-label="Contact form (demo)">
              <div>
                <label htmlFor="contact-name" className="text-muted text-sm">
                  Your name
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-muted text-sm">
                  Email address
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Email address"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="text-muted text-sm">
                  Your message
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  placeholder="Your message"
                  rows={5}
                  required
                />
              </div>
              <button
                type="button"
                className="bg-forest text-ivory hover:bg-forest-2 h-11 rounded-full px-6 text-sm font-medium"
              >
                Send message
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
