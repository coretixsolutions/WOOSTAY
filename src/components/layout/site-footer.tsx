import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";

export function SiteFooter() {
  return (
    <footer className="bg-midnight text-ivory mt-24">
      <div className="container-woostay grid grid-cols-1 gap-10 py-16 md:grid-cols-4">
        <div>
          <Wordmark className="text-ivory" />
          <p className="text-ivory/70 mt-4 text-sm leading-relaxed">
            Beyond the ordinary. Into the extraordinary. A premium hospitality
            experience by Coretix Solutions.
          </p>
        </div>
        <div>
          <h4 className="text-champagne mb-4 text-xs tracking-[0.25em] uppercase">
            Explore
          </h4>
          <ul className="text-ivory/80 space-y-2 text-sm">
            <li>
              <Link href="/hotels">Hotels & resorts</Link>
            </li>
            <li>
              <Link href="/destinations">Destinations</Link>
            </li>
            <li>
              <Link href="/offers">Special offers</Link>
            </li>
            <li>
              <Link href="/journal">Travel journal</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-champagne mb-4 text-xs tracking-[0.25em] uppercase">
            Company
          </h4>
          <ul className="text-ivory/80 space-y-2 text-sm">
            <li>
              <Link href="/about">About WOOSTAY</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/guest">Guest portal</Link>
            </li>
            <li>
              <Link href="/admin">Management</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-champagne mb-4 text-xs tracking-[0.25em] uppercase">
            Portfolio note
          </h4>
          <p className="text-ivory/70 text-sm leading-relaxed">
            WOOSTAY is a fictional portfolio demonstration. Booking and payment
            are simulated. No real credentials are collected.
          </p>
        </div>
      </div>
      <div className="border-ivory/10 border-t">
        <div className="container-woostay text-ivory/50 flex justify-between py-6 text-xs">
          <span>© 2026 WOOSTAY by Coretix Solutions.</span>
          <span>Demo only — not a real booking service.</span>
        </div>
      </div>
    </footer>
  );
}
