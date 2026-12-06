import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageSkeleton from "@/components/PageSkeleton";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import TourCard from "@/components/TourCard";
import RouteMap from "@/components/RouteMap";
import { getCategory, getTour, tours, type Day } from "@/data/tours";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return tours.map((t) => ({ category: t.category, slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const t = getTour(category, slug);
  return t ? { title: t.title, description: t.tagline } : {};
}

function DayBlock({ d }: { d: Day }) {
  return (
    <li className="grid gap-4 border-t border-line py-10 sm:grid-cols-[120px_1fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">Day</p>
        <p className="display mt-1 text-5xl text-blue">{d.day}</p>
      </div>
      <div>
        <h3 className="headline text-2xl text-deep md:text-3xl">{d.title}</h3>
        {d.text && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{d.text}</p>}
        {d.bullets && (
          <ul className="mt-4 max-w-2xl space-y-2.5">
            {d.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-ink/80">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                {b}
              </li>
            ))}
          </ul>
        )}
        {d.match && (
          <div className="mt-6 space-y-3">
            {d.match.map((m) => (
              <div key={m.label + m.venue} className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-2xl bg-sky px-5 py-4">
                <span className="rounded-full bg-blue px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">Match</span>
                <span className="font-semibold text-deep">{m.label}</span>
                <span className="text-sm text-mist">📍 {m.venue}</span>
              </div>
            ))}
          </div>
        )}
        {d.note && <p className="mt-5 max-w-2xl border-l-2 border-brand pl-4 text-sm text-mist">{d.note}</p>}
      </div>
    </li>
  );
}

export default function TourPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TourContent params={params} />
    </Suspense>
  );
}

async function TourContent({ params }: Props) {
  const { category, slug } = await params;
  const tour = getTour(category, slug);
  const cat = getCategory(category);
  if (!tour || !cat) notFound();

  const related = tours.filter((t) => t.slug !== tour.slug && t.category === tour.category);
  const more = related.length > 0 ? related.slice(0, 3) : tours.filter((t) => t.slug !== tour.slug).slice(0, 3);

  const facts = [
    { label: "Duration", value: `${tour.days} Days / ${tour.nights} Nights` },
    { label: "Destinations", value: tour.places.join(" • ") },
    { label: "Ideal for", value: tour.idealFor.join(" • ") },
    { label: "Tour focus", value: tour.keyFact },
  ];

  return (
    <main>
      <PageHero
        image={tour.image}
        alt={tour.alt}
        eyebrow={cat.title}
        title={tour.title}
        intro={tour.tagline}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Tours", href: "/tours" },
          { label: cat.title, href: cat.href },
          { label: tour.shortTitle },
        ]}
      />

      {/* Facts strip */}
      <section className="grid gap-px border-b border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="bg-white px-6 py-8 md:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">{f.label}</p>
            <p className="mt-2 font-semibold text-deep">{f.value}</p>
          </div>
        ))}
      </section>

      {/* Itinerary */}
      <section className="grid gap-12 bg-white px-6 py-24 md:px-12 lg:grid-cols-[1fr_2.2fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>Day by day</SectionLabel>
          <h2 className="display mt-8 text-5xl text-deep md:text-6xl">The itinerary</h2>
          <div className="mt-10 rounded-3xl bg-sky p-8">
            <h3 className="font-semibold text-deep">Tour highlights</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {tour.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-ink/80">
                  <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden>
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={`/enquiry?tour=${tour.slug}`}
            className="group mt-6 flex items-center justify-between rounded-full bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-deep"
          >
            Enquire about this tour
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </aside>
        <ol className="border-b border-line">
          {tour.itinerary.map((d) => (
            <DayBlock key={d.day} d={d} />
          ))}
        </ol>
      </section>

      {/* Route map */}
      <section className="bg-sky px-6 py-24 md:px-12">
        <RouteMap route={tour.route} title={tour.shortTitle} days={tour.days}>
          <SectionLabel>The route</SectionLabel>
          <h2 className="display mt-8 text-5xl text-deep md:text-6xl">Where you&apos;ll travel</h2>
          <p className="mt-6 max-w-lg text-mist">
            Stops are numbered in the order you first reach them. Travel times are approximate and depend on traffic and fixtures.
          </p>
        </RouteMap>
      </section>

      {/* More tours */}
      <section className="bg-white px-6 py-24 md:px-12">
        <SectionLabel>{related.length > 0 ? `More ${cat.title.toLowerCase()}` : "You might also like"}</SectionLabel>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((t) => (
            <div key={t.slug} className="border border-line">
              <TourCard tour={t} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
