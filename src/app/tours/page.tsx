import type { Metadata } from "next";
import Image from "next/image";
import { focus } from "@/lib/focus";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { unsplash } from "@/lib/unsplash";
import SectionLabel from "@/components/SectionLabel";
import TourCard from "@/components/TourCard";
import { categories, toursIn } from "@/data/tours";

export const metadata: Metadata = {
  title: "Tours",
  description: "Educational, sports and leisure group tours across Sri Lanka.",
};

export default function ToursPage() {
  return (
    <main>
      <PageHero
        image={unsplash("1612862862126-865765df2ded")}
        alt="Aerial view of Sigiriya rock fortress rising above the forest"
        eyebrow="All tours"
        title="Tours with a purpose"
        intro="Seven ready-made itineraries across three styles of travel. Each one can be tailored to your group's dates, size and goals."
        crumbs={[{ label: "Home", href: "/" }, { label: "Tours" }]}
      />

      {categories.map((c, i) => (
        <section key={c.key} className={`border-b border-line px-6 py-24 md:px-12 ${i % 2 === 1 ? "bg-sky" : "bg-white"}`}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <SectionLabel>{c.title}</SectionLabel>
              <h2 className="headline mt-8 text-4xl text-deep md:text-6xl">{c.headline}</h2>
              <p className="mt-6 max-w-lg text-lg text-mist">{c.intro}</p>
              <Link href={c.href} className="mt-8 inline-flex items-center gap-2 font-semibold text-blue hover:underline">
                Explore {c.title.toLowerCase()} <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={c.image} style={focus(c.image)} alt={c.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {toursIn(c.key).map((t) => (
              <div key={t.slug} className="border border-line">
                <TourCard tour={t} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
