import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { getRoom, getHotel } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();
  const hotel = getHotel(room.hotelSlug);
  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <Parallax className="absolute inset-0" speed={0.15}>
          <Image
            src={room.images[0]}
            alt={room.name}
            fill
            priority
            className="scale-110 object-cover"
          />
        </Parallax>
        <div className="from-midnight/20 to-midnight/70 absolute inset-0 bg-gradient-to-b" />
        <div className="relative z-10 flex h-full items-end">
          <Container className="pb-12">
            <p className="text-champagne mb-3 text-xs tracking-[0.4em] uppercase">
              {hotel?.name}
            </p>
            <h1 className="text-ivory font-serif text-5xl md:text-7xl">
              {room.name}
            </h1>
            <p className="text-ivory/80 mt-3">
              {room.type} · {room.size} m² · {room.bed} · {room.view} view
            </p>
          </Container>
        </div>
      </section>
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <SectionHeading title="The room" />
              <p className="text-foreground/80 mt-6 leading-relaxed">
                {room.longDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {room.amenities.map((a) => (
                  <Badge key={a} variant="muted">
                    {a}
                  </Badge>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                <div>
                  <p className="text-muted text-xs">Size</p>
                  <p className="mt-1 font-medium">{room.size} m²</p>
                </div>
                <div>
                  <p className="text-muted text-xs">Capacity</p>
                  <p className="mt-1 font-medium">{room.capacity} guests</p>
                </div>
                <div>
                  <p className="text-muted text-xs">Bed</p>
                  <p className="mt-1 font-medium">{room.bed}</p>
                </div>
                <div>
                  <p className="text-muted text-xs">View</p>
                  <p className="mt-1 font-medium">{room.view}</p>
                </div>
              </div>
            </Reveal>
            <div className="bg-surface-2 border-border h-fit rounded-2xl border p-6">
              <p className="text-muted text-xs tracking-wider uppercase">
                From
              </p>
              <p className="mt-1 font-serif text-4xl">
                {formatCurrency(room.price)}
                <span className="text-muted text-sm">/night</span>
              </p>
              <Link
                href={`/book?hotel=${room.hotelSlug}&room=${room.slug}`}
                className="bg-forest text-ivory hover:bg-forest-2 mt-6 block h-11 rounded-xl text-center text-sm leading-[44px] font-medium"
              >
                Reserve this room
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
