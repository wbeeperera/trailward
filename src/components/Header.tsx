"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const [scrolled, setScrolled] = useState(false);
  const [toursOpen, setToursOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Transparent over the photo banner at the top of every page; solid once scrolled
  // (or while the mobile menu is open).
  const solid = scrolled || mobileOpen;
  const linkClass = (active: boolean) =>
    `transition-colors ${solid ? "hover:text-blue" : "hover:text-white"} ${
      active ? (solid ? "text-blue" : "text-white") : solid ? "" : "text-white/80"
    }`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${
        solid
          ? "bg-white/95 shadow-[0_8px_30px_-12px_rgba(11,29,64,0.18)] backdrop-blur-md"
          : "bg-gradient-to-b from-deep/50 to-transparent text-white"
      }`}
    >
      <div className="flex h-20 items-stretch">
        <Link
          href="/"
          className="flex items-center px-6 md:px-12"
          aria-label="Trailward home"
        >
          <span className="relative block">
            <Image
              src="/brand/logo-blue.png"
              alt="Trailward"
              width={150}
              height={29}
              priority
              className={`transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
            />
            <Image
              src="/brand/logo-light.png"
              alt=""
              width={150}
              height={29}
              priority
              className={`absolute inset-0 transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`}
            />
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-9 pr-12 text-[15px] font-medium lg:flex" aria-label="Main">
          <Link href="/" className={linkClass(isActive("/"))}>
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setToursOpen(true)}
            onMouseLeave={() => setToursOpen(false)}
          >
            <button
              type="button"
              className={`flex items-center gap-1.5 ${linkClass(isActive("/tours"))}`}
              aria-expanded={toursOpen}
              aria-haspopup="true"
              onClick={() => setToursOpen((v) => !v)}
            >
              Tours
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform ${toursOpen ? "rotate-180" : ""}`}>
                <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <div
              className={`absolute left-1/2 top-full w-60 -translate-x-1/2 pt-5 transition-all duration-200 ${
                toursOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
              }`}
            >
              <ul className="overflow-hidden rounded-2xl border border-line bg-white p-2 text-ink shadow-2xl shadow-ink/10">
                {nav.tours.map((t) => (
                  <li key={t.href}>
                    <Link
                      href={t.href}
                      className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:text-blue focus-visible:text-blue"
                    >
                      {t.label}
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {nav.links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(isActive(l.href))}>
              {l.label}
            </Link>
          ))}

          <Link
            href="/enquiry"
            className={`rounded-full px-5 py-2.5 font-semibold transition-colors ${
              solid ? "bg-blue text-white hover:bg-deep" : "bg-white text-deep hover:bg-sky-2"
            }`}
          >
            Enquire
          </Link>
        </nav>

        <button
          type="button"
          className="ml-auto flex items-center px-6 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-0.5 w-6 transition-all ${solid ? "bg-ink" : "bg-white"} ${mobileOpen ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-6 transition-all ${solid ? "bg-ink" : "bg-white"} ${mobileOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-line px-6 pb-8 pt-4 lg:hidden" aria-label="Mobile">
          <ul className="space-y-1 text-lg font-medium">
            <li>
              <Link href="/" className="block py-2" onClick={() => setMobileOpen(false)}>Home</Link>
            </li>
            <li className="py-2 text-mist text-sm uppercase tracking-widest">Tours</li>
            {nav.tours.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="block py-2 pl-4" onClick={() => setMobileOpen(false)}>{t.label}</Link>
              </li>
            ))}
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-2" onClick={() => setMobileOpen(false)}>{l.label}</Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/enquiry"
                className="block rounded-full bg-blue px-6 py-3.5 text-center font-semibold text-white"
                onClick={() => setMobileOpen(false)}
              >
                Enquire
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
