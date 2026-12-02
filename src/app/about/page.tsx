import type { Metadata } from "next";
import Image from "next/image";
import { focus } from "@/lib/focus";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import Safety from "@/components/sections/Safety";
import PhotoGallery from "@/components/PhotoGallery";
import { staysAndExperiences } from "@/data/gallery";
import { about, contact, included } from "@/data/site";
import { categories, toursIn } from "@/data/tours";

export const metadata: Metadata = {
  title: "About Us",
  description: "Trailward designs sports, educational and leisure group tours across Sri Lanka, run by a team based in Panadura.",
};

const partners = [
  {
    name: "Foundation of Goodness",
    place: "Seenigama, south coast",
    text: "A community development organisation working through sport, education and social programmes. Our educational, netball, hockey and football tours spend time at its Centre of Excellence.",
  },
  {
    name: "MJF Charity Foundation",
    place: "Kalkudah, east coast",
    text: "Our rugby tour visits the centre in Kalkudah, where teams join local children for educational activities and sport.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        image="/images/gallery/cycling-forest.jpg"
        alt="A group of travellers cycling along a forest track"
        eyebrow="About Us"
        title="Journeys that build teams, minds and memories"
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Story */}
      <section className="border-b border-line bg-white px-6 py-24 md:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_3fr]">
          <SectionLabel>Who we are</SectionLabel>
          <p className="headline max-w-5xl text-3xl text-deep md:text-5xl">{about.body}</p>
        </div>
        <dl className="mt-20 grid gap-8 sm:grid-cols-3">
          {about.stats.map((s) => (
            <div key={s.label} className="border-t border-line pt-6">
              <dt className="display text-6xl text-blue md:text-7xl">{s.value}</dt>
              <dd className="mt-4 text-mist">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* What we do */}
      <section className="border-b border-line bg-sky px-6 py-24 md:px-12">
        <SectionLabel>What we do</SectionLabel>
        <h2 className="display mt-8 text-5xl text-deep md:text-7xl">Three styles of travel</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.key} href={c.href} className="group bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={c.image} style={focus(c.image)} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8">
                <div className="flex items-baseline justify-between">
                  <h3 className="headline text-2xl text-deep">{c.title}</h3>
                  <span className="text-sm text-mist">/ {toursIn(c.key).length} {toursIn(c.key).length === 1 ? "tour" : "tours"}</span>
                </div>
                <p className="mt-3 text-mist">{c.intro}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-blue">
                  View tours <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="border-b border-line bg-white px-6 py-24 md:px-12">
        <SectionLabel>How we work</SectionLabel>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-2">
          <h2 className="display text-5xl text-deep md:text-7xl">Every tour, end to end</h2>
          <p className="max-w-lg text-lg text-mist">{included.body}</p>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {included.steps.map((s) => (
            <div key={s.n} className="border-t-2 border-blue pt-6">
              <p className="display text-5xl text-blue">{s.n}</p>
              <h3 className="mt-4 text-xl font-semibold text-deep">{s.title}</h3>
              <p className="mt-2 text-mist">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <PhotoGallery
        label="Stays & experiences"
        title="Where you'll stay and what you'll do"
        intro="A taste of the hotels, food and experiences that make up a Trailward tour, from colonial-era rooms to river safaris and village life."
        photos={staysAndExperiences}
        tone="sky"
      />

      <Safety />

      {/* Community partners */}
      <section className="bg-deep px-6 py-24 text-white md:px-12">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-2">Community</p>
        <h2 className="display mt-8 max-w-4xl text-5xl md:text-7xl">Giving back is part of the trip</h2>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {partners.map((p) => (
            <div key={p.name} className="rounded-3xl border border-white/15 p-8 md:p-10">
              <p className="text-sm text-white/60">{p.place}</p>
              <h3 className="headline mt-2 text-3xl">{p.name}</h3>
              <p className="mt-4 text-white/80">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Office */}
      <section className="grid border-b border-line bg-white lg:grid-cols-2">
        <div className="px-6 py-24 md:px-12">
          <SectionLabel>Visit us</SectionLabel>
          <h2 className="display mt-8 text-5xl text-deep md:text-6xl">Based in Sri Lanka</h2>
          <address className="mt-10 space-y-3 text-xl not-italic text-deep">
            {contact.addressLines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
        </div>
        <div className="relative min-h-[320px]">
          <Image
            src="/images/gallery/bullock-cart-driver.jpg"
            style={focus("/images/gallery/bullock-cart-driver.jpg")}
            alt="A bullock-cart driver on a village track"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>
    </main>
  );
}
