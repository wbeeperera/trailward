import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { focus } from "@/lib/focus";
import { Suspense } from "react";
import PageSkeleton from "@/components/PageSkeleton";
import PhotoGallery from "@/components/PhotoGallery";
import { leisureHighlights } from "@/data/gallery";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import TourCard from "@/components/TourCard";
import { categories, getCategory, tourHref, toursIn, type Tour } from "@/data/tours";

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

/** A category's only tour, shown wide with its highlights so the section isn't one lone card. */
function FeaturedTour({ tour }: { tour: Tour }) {
  return (
    <Link
      href={tourHref(tour)}
      className="group mt-14 grid overflow-hidden border border-sky-2 bg-white lg:grid-cols-[1.1fr_1fr]"
    >
      <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[560px]">
        <Image
          src={tour.image}
          style={focus(tour.image)}
          alt={tour.alt}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-deep">
          {tour.days} Days / {tour.nights} Nights
        </span>
      </div>

      <div className="flex flex-col p-8 md:p-12">
        <h3 className="headline text-3xl text-deep md:text-4xl">{tour.shortTitle}</h3>
        <p className="mt-3 text-mist">{tour.places.join(" • ")}</p>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">{tour.tagline}</p>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-mist">Highlights</p>
        <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {tour.highlights.slice(0, 8).map((h) => (
            <li key={h} className="flex gap-3 text-sm text-deep">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2">
          {tour.idealFor.map((i) => (
            <span key={i} className="rounded-full bg-sky px-3 py-1 text-xs font-medium text-deep">
              {i}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-2 pt-10 font-semibold text-blue">
          View itinerary <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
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
        {list.length === 1 ? (
          <FeaturedTour tour={list[0]} />
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((t) => (
              <div key={t.slug} className="border border-sky-2">
                <TourCard tour={t} />
              </div>
            ))}
          </div>
        )}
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
