import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";

export default function GuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nav = [
    { href: "/guest", label: "Dashboard" },
    { href: "/guest/reservations", label: "Reservations" },
    { href: "/guest/profile", label: "Profile" },
    { href: "/guest/concierge", label: "Concierge" },
  ];
  return (
    <div className="bg-surface-2 min-h-screen">
      <header className="bg-midnight text-ivory">
        <div className="container-woostay flex flex-wrap items-center justify-between gap-4 py-4">
          <Wordmark className="text-ivory" />
          <nav
            className="flex flex-wrap gap-3 text-sm"
            aria-label="Guest navigation"
          >
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-ivory/80 hover:text-ivory"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" className="container-woostay py-10" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
