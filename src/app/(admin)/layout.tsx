import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nav = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/reservations", label: "Reservations" },
    { href: "/admin/rooms", label: "Rooms & types" },
    { href: "/admin/guests", label: "Guests" },
    { href: "/admin/housekeeping", label: "Housekeeping" },
    { href: "/admin/staff", label: "Staff" },
    { href: "/admin/concierge", label: "Concierge & services" },
    { href: "/admin/offers", label: "Offers & packages" },
    { href: "/admin/reports", label: "Reports" },
    { href: "/admin/settings", label: "Settings" },
  ];
  return (
    <div className="bg-surface-2 flex min-h-screen">
      <aside className="bg-midnight text-ivory hidden w-64 flex-shrink-0 md:block">
        <div className="border-ivory/10 border-b p-6">
          <Wordmark className="text-ivory" />
          <p className="text-ivory/50 mt-1 text-xs">Management console</p>
        </div>
        <nav className="space-y-1 p-4">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-ivory/80 hover:bg-ivory/10 hover:text-ivory block rounded-lg px-3 py-2 text-sm"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-4">
          <Link href="/" className="text-ivory/50 hover:text-ivory text-xs">
            ← Public site
          </Link>
        </div>
      </aside>
      <main
        id="main-content"
        className="flex-1 overflow-x-auto p-6 md:p-10"
        tabIndex={-1}
      >
        {children}
      </main>
    </div>
  );
}
