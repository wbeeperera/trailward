import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { contact, included } from "@/data/site";
import { categories, tours, type CategoryKey } from "@/data/tours";

export const metadata: Metadata = {
  title: "Enquire",
  description: "Tell Trailward about your group and we'll come back with a tailored Sri Lanka itinerary.",
};

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/** Reads ?tour=<slug> (pre-selects a tour and its type) or ?type=<category>. */
async function PrefilledForm({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const tour = tours.find((t) => t.slug === first(params.tour));
  const typeParam = first(params.type);
  const tourType: CategoryKey | undefined = tour?.category ?? categories.find((c) => c.key === typeParam)?.key;

  return <EnquiryForm key={tour?.slug ?? tourType ?? "blank"} initialTourType={tourType} initialTour={tour?.slug} />;
}

export default function EnquiryPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      <PageHero
        image="/images/gallery/lagoon-boat-couple.jpg"
        alt="Two travellers on the bow of a boat looking out over a lagoon"
        eyebrow="Enquire"
        title="Let's plan your trip"
        intro="Tell us about your group. We'll bring together the places, fixtures and practical details into one considered journey."
        crumbs={[{ label: "Home", href: "/" }, { label: "Enquire" }]}
      />

      <section className="grid gap-16 bg-white px-6 py-24 md:px-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>Start an enquiry</SectionLabel>
          <h2 className="display mt-8 text-5xl text-deep md:text-6xl">Tell us about your group</h2>
          <p className="mt-6 max-w-md text-lg text-mist">
            Share what you know today. Dates and details can be refined with our team as the itinerary takes shape.
          </p>

          <div className="mt-10 rounded-3xl bg-sky p-8">
            <h3 className="font-semibold text-deep">What happens next</h3>
            <ol className="mt-5 space-y-4">
              {included.steps.map((s) => (
                <li key={s.n} className="flex gap-4 text-sm">
                  <span className="font-semibold text-blue">{s.n}</span>
                  <span>
                    <span className="font-semibold text-deep">{s.title}.</span>{" "}
                    <span className="text-ink/80">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 border-t border-line pt-7 text-sm">
            <p className="text-mist">Prefer to speak directly?</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              <a href={contact.phoneHref} className="font-semibold text-deep transition-colors hover:text-blue">{contact.phone}</a>
              <a href={`mailto:${contact.email}`} className="font-semibold text-deep transition-colors hover:text-blue">{contact.email}</a>
            </div>
          </div>
        </aside>

        <div>
          <Suspense fallback={<div className="h-[720px] animate-pulse rounded-3xl bg-sky" aria-hidden />}>
            <PrefilledForm searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
