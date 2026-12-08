import Link from "next/link";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center">
      <Container className="text-center">
        <h1 className="font-serif text-6xl">404</h1>
        <p className="text-muted mt-3">This page has wandered off.</p>
        <Link
          href="/"
          className="text-champagne mt-6 inline-block underline underline-offset-4"
        >
          Return home
        </Link>
      </Container>
    </div>
  );
}
