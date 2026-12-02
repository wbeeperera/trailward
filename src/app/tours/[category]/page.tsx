import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PageSkeleton from "@/components/PageSkeleton";
import PhotoGallery from "@/components/PhotoGallery";
import { leisureHighlights } from "@/data/gallery";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import TourCard from "@/components/TourCard";
import { categories, getCategory, toursIn } from "@/data/tours";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.key }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  return c ? { title: c.title, description: c.intro } : {};
}

export default function CategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Props) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const list = toursIn(c.key);
  const others = categories.filter((o) => o.key !== c.key);

  return (
    <main>
      <PageHero
        image={c.image}
        alt={c.alt}
        eyebrow={c.title}
        title={c.headline}
        intro={c.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "Tours", href: "/tours" }, { label: c.title }]}
      />

      <section className="border-b border-line bg-white px-6 py-24 md:px-12">
        <SectionLabel>Why travel this way</SectionLabel>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {c.points.map((p, i) => (
            <div key={p.title} className="border-t border-line pt-6">
              <p className="display text-5xl text-blue">0{i + 1}</p>
              <h2 className="mt-6 text-xl font-semibold text-deep">{p.title}</h2>
              <p className="mt-2 text-mist">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {c.key === "leisure" && (
        <PhotoGallery
          label="The leisure side of Sri Lanka"
          title="Slow down"
          intro="Lagoon boat trips, rooms by the sea, long dinners and Ayurveda. The moments between the adventures."
          photos={leisureHighlights}
        />
      )}

      <section className="bg-sky px-6 py-24 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-5xl text-deep md:text-7xl">
            {list.length === 1 ? "The itinerary" : `${list.length} itineraries`}
          </h2>
          <p className="max-w-md text-mist">Choose a tour to see the full day-by-day plan, route map and highlights.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <div key={t.slug} className="border border-sky-2">
              <TourCard tour={t} />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white px-6 py-20 md:px-12">
        <SectionLabel>Other ways to travel</SectionLabel>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.key} href={o.href} className="group flex items-center justify-between border border-line p-8 transition-colors hover:border-blue">
              <span className="headline text-3xl text-deep md:text-4xl">{o.title}</span>
              <span aria-hidden className="text-2xl text-blue transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
