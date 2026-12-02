import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import ContactBand from "@/components/ContactBand";
import Locations from "@/components/sections/Locations";
import { locations, regions } from "@/data/site";
import { tourHref, tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Locations",
  description: "Heritage, highland, scenic and coastal destinations visited on Trailward tours.",
};

const toursVisiting = (name: string) =>
  tours.filter((t) => t.route.includes(name) || t.places.includes(name));

export default function LocationsPage() {
  return (
    <main>
      <PageHero
        image="https://images.unsplash.com/photo-1653959747793-c7c3775665f0"
        alt="Aerial view of Sri Lanka's tropical coastline"
        eyebrow="Locations"
        title="Four sides of one island"
        intro="Ancient capitals, misty tea country, national parks and surf towns, all within a few hours of each other."
        crumbs={[{ label: "Home", href: "/" }, { label: "Locations" }]}
      />

      <Locations />

      {regions.map((r, i) => {
        const list = locations.filter((l) => l.region === r.name);
        return (
          <section
            key={r.name}
            id={r.name.toLowerCase()}
            className={`scroll-mt-20 border-b border-line px-6 py-24 md:px-12 ${i % 2 === 0 ? "bg-white" : "bg-sky"}`}
          >
            <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
              <div>
                <SectionLabel>{r.name}</SectionLabel>
                <h2 className="display mt-8 text-5xl text-deep md:text-7xl">{r.name}</h2>
                <p className="mt-6 max-w-md text-lg text-mist">{r.blurb}</p>
                <div className="relative mt-10 aspect-[4/3] overflow-hidden">
                  <Image src={r.image} alt={r.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              </div>

              <ul className="divide-y divide-line border-y border-line">
                {list.map((l) => {
                  const visiting = toursVisiting(l.name);
                  return (
                    <li key={l.name} className="py-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="headline text-2xl text-deep md:text-3xl">{l.name}</h3>
                        <span className="text-sm text-mist">{visiting.length} {visiting.length === 1 ? "tour" : "tours"}</span>
                      </div>
                      <p className="mt-2 text-ink/80">{l.note}</p>
                      {visiting.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {visiting.map((t) => (
                            <Link
                              key={t.slug}
                              href={tourHref(t)}
                              className="rounded-full border border-sky-2 bg-white px-3 py-1 text-xs font-medium text-blue transition-colors hover:border-blue"
                            >
                              {t.shortTitle}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}

      <ContactBand title="Not sure which region suits your group?" />
    </main>
  );
}
