import Link from "next/link";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`font-serif text-xl tracking-[0.25em] md:text-2xl ${className}`}
    >
      WOO<span className="text-champagne">STAY</span>
    </Link>
  );
}
