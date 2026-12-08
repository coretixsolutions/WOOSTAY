"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Wordmark } from "@/components/brand/wordmark";
import { Magnetic } from "@/components/ui/magnetic";

const nav = [
  { href: "/search", label: "Find a stay" },
  { href: "/hotels", label: "Hotels" },
  { href: "/destinations", label: "Destinations" },
  { href: "/rooms", label: "Rooms" },
  { href: "/dining", label: "Dining" },
  { href: "/spa", label: "Wellness" },
  { href: "/experiences", label: "Experiences" },
  { href: "/offers", label: "Offers" },
  { href: "/journal", label: "Journal" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled || open;

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: solid
          ? "rgba(245,241,232,0.92)"
          : "rgba(245,241,232,0)",
        backdropFilter: solid ? "blur(12px)" : "blur(0px)",
        borderBottomColor: solid
          ? "rgba(226,220,207,1)"
          : "rgba(226,220,207,0)",
      }}
      transition={
        reduced ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
      }
      className="sticky top-0 z-40 border-b"
      style={{ borderBottomWidth: 1, borderStyle: "solid" }}
    >
      <div className="container-woostay flex h-16 items-center justify-between md:h-20">
        <Wordmark className={solid ? "text-foreground" : "text-ivory"} />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm transition-colors ${
                solid
                  ? "text-foreground/80 hover:text-foreground"
                  : "text-ivory/85 hover:text-ivory"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/guest"
            className={`text-sm ${
              solid
                ? "text-foreground/80 hover:text-foreground"
                : "text-ivory/85 hover:text-ivory"
            }`}
          >
            Guest portal
          </Link>
          <Magnetic strength={0.2}>
            <Link
              href="/book"
              className="bg-forest text-ivory hover:bg-forest-2 inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-medium transition-all"
            >
              Book a stay
            </Link>
          </Magnetic>
        </div>
        <button
          className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
            solid ? "text-foreground" : "text-ivory"
          }`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <div
          id="mobile-nav"
          className="border-border bg-ivory border-t lg:hidden"
        >
          <nav
            className="container-woostay flex flex-col gap-3 py-4"
            aria-label="Mobile navigation"
          >
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-foreground py-2 text-base"
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/guest"
              onClick={() => setOpen(false)}
              className="text-foreground py-2 text-base"
            >
              Guest portal
            </Link>
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="text-champagne py-2 text-base"
            >
              Book a stay
            </Link>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
