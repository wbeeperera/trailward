import Image from "next/image";
import { focus } from "@/lib/focus";
import Link from "next/link";
import { contact, footerImage, nav } from "@/data/site";

export default function Footer() {
  const bigLinks = [
    { label: "Tours", href: "/tours" },
    { label: "Locations", href: "/locations" },
    { label: "Explore Guide", href: "/explore-guide" },
    { label: "About Us", href: "/about" },
  ];

  return (
    <footer className="bg-deep px-6 pt-24 text-white md:px-12">
      <div className="relative aspect-[16/7] overflow-hidden md:aspect-[16/5]">
        <Image src={footerImage.image} style={focus(footerImage.image)} alt={footerImage.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/75 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12">
          <p className="headline max-w-xl text-3xl md:text-5xl">Planning a group trip to Sri Lanka?</p>
          <p className="mt-4 text-lg text-white/85">
            Call{" "}
            <a href={contact.phoneHref} className="font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white">
              {contact.phone}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${contact.email}`} className="font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white">
              {contact.email}
            </a>
          </p>
          <Link
            href="/enquiry"
            className="group mt-6 flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-deep transition-colors hover:bg-sky-2"
          >
            Send an enquiry
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      <div className="grid gap-12 py-20 md:grid-cols-3">
        <div>
          <Image src="/brand/logo-light.png" alt="Trailward" width={180} height={35} />
          <p className="mt-6 max-w-xs text-white/65">Sports, educational and leisure tours across Sri Lanka.</p>
        </div>

        <ul>
          {bigLinks.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="display group flex items-baseline gap-2 py-1 text-4xl transition-colors hover:text-sky-2 md:text-5xl">
                <span className="font-light text-blue group-hover:text-sky-2">+</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <address className="space-y-4 text-lg not-italic md:text-xl">
          <a href={contact.phoneHref} className="block font-medium transition-colors hover:text-sky-2">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="block font-medium transition-colors hover:text-sky-2">
            {contact.email}
          </a>
          <p className="pt-2 text-base text-white/65">
            {contact.addressLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </p>
        </address>
      </div>

      <div className="flex flex-col gap-4 border-t border-white/15 py-8 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
        <p>© 2026 Trailward. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {nav.tours.map((t) => (
            <Link key={t.href} href={t.href} className="hover:text-white">{t.label}</Link>
          ))}
        </div>
        <p>
          Designed &amp; Developed by{" "}
          <a
            href="https://www.serenod.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline underline-offset-2 transition-colors hover:text-sky-2"
            style={{ fontFamily: '"Clash Display", sans-serif', fontWeight: 700 }}
          >
            SERENODE
          </a>
        </p>
      </div>
    </footer>
  );
}
