import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/layout/container";
import { getJournalPost } from "@/lib/data";

export default async function JournalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();
  return (
    <Section>
      <Container className="max-w-3xl">
        <p className="text-champagne mb-3 text-xs tracking-[0.4em] uppercase">
          {post.category} · {post.date}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl">{post.title}</h1>
        <p className="text-muted mt-3 text-sm">By {post.author}</p>
        <div className="relative mt-8 h-80 overflow-hidden rounded-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="text-foreground/80 mt-8 space-y-4 leading-relaxed">
          <p>{post.content}</p>
        </div>
        <Link
          href="/journal"
          className="text-champagne mt-8 inline-block text-sm underline underline-offset-4"
        >
          ← Back to journal
        </Link>
      </Container>
    </Section>
  );
}
