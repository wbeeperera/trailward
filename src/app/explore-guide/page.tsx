import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import ContactBand from "@/components/ContactBand";
import { essentials, etiquette, food, landmarks, seasons } from "@/data/guide";

export const metadata: Metadata = {
  title: "Explore Guide",
  description: "Practical information, landmarks, etiquette and food to know before travelling to Sri Lanka.",
};

const sections = [
  { id: "essentials", label: "Essentials" },
  { id: "when-to-go", label: "When to go" },
  { id: "landmarks", label: "Landmarks" },
  { id: "etiquette", label: "Etiquette" },
  { id: "food", label: "Food" },
];

export default function ExploreGuidePage() {
  return (
    <main>
      <PageHero
        image="https://images.unsplash.com/photo-1783125385922-71933038f814"
        alt="People sitting on the ramparts of Galle Fort near the clock tower"
        eyebrow="Explore Guide"
        title="Know before you go"
        intro="The practical details, landmarks, customs and food your group will meet along the way."
        crumbs={[{ label: "Home", href: "/" }, { label: "Explore Guide" }]}
      />

      {/* In-page navigation */}
      <nav aria-label="Guide sections" className="sticky top-20 z-30 border-b border-line bg-white/95 backdrop-blur-md">
        <ul className="flex gap-1 overflow-x-auto px-6 py-3 md:px-12">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-deep transition-colors hover:bg-sky hover:text-blue">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="essentials" className="scroll-mt-40 border-b border-line bg-white px-6 py-24 md:px-12">
        <SectionLabel>Essentials</SectionLabel>
        <h2 className="display mt-8 text-5xl text-deep md:text-7xl">The practical bits</h2>
        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {essentials.map((e) => (
            <div key={e.title} className="bg-white p-8">
              <h3 className="text-xl font-semibold text-deep">{e.title}</h3>
              <p className="mt-3 text-mist">{e.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="when-to-go" className="scroll-mt-40 bg-deep px-6 py-24 text-white md:px-12">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-2">When to go</p>
        <h2 className="display mt-8 max-w-4xl text-5xl md:text-7xl">Two monsoons, so it&apos;s always the season somewhere</h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {seasons.map((s) => (
            <div key={s.region} className="border-t border-white/20 pt-6">
              <p className="text-sm text-white/65">{s.region}</p>
              <p className="headline mt-3 text-3xl md:text-4xl">{s.best}</p>
              <p className="mt-4 text-white/75">{s.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-2xl text-white/70">
          Lowland temperatures sit around 27–31°C all year. The hill country is noticeably cooler, so pack a warm layer for Kandy, Nuwara Eliya and Ella.
        </p>
      </section>

      <section id="landmarks" className="scroll-mt-40 border-b border-line bg-white px-6 py-24 md:px-12">
        <SectionLabel>Landmarks</SectionLabel>
        <h2 className="display mt-8 text-5xl text-deep md:text-7xl">Places you&apos;ll meet</h2>
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {landmarks.map((l) => (
            <article key={l.name}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={l.image} alt={l.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue">{l.region}</p>
              <h3 className="headline mt-2 text-2xl text-deep">{l.name}</h3>
              <p className="mt-3 text-mist">{l.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="etiquette" className="scroll-mt-40 border-b border-line bg-sky px-6 py-24 md:px-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionLabel>Etiquette</SectionLabel>
            <h2 className="display mt-8 text-5xl text-deep md:text-7xl">Respect goes a long way</h2>
            <p className="mt-6 max-w-md text-lg text-mist">
              Sri Lanka is welcoming and relaxed, and a few simple customs make visits to sacred sites go smoothly.
            </p>
          </div>
          <ol className="divide-y divide-sky-2 border-y border-sky-2">
            {etiquette.map((e, i) => (
              <li key={e} className="flex gap-6 py-6">
                <span className="display text-3xl text-blue">{String(i + 1).padStart(2, "0")}</span>
                <span className="pt-1 text-lg text-deep">{e}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="food" className="scroll-mt-40 grid bg-white lg:grid-cols-2">
        <div className="relative min-h-[360px]">
          <Image src={food.image} alt={food.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="px-6 py-24 md:px-12">
          <SectionLabel>Food</SectionLabel>
          <h2 className="display mt-8 text-5xl text-deep md:text-6xl">What to try</h2>
          <dl className="mt-10 space-y-6">
            {food.items.map((f) => (
              <div key={f.name} className="border-t border-line pt-5">
                <dt className="text-xl font-semibold text-deep">{f.name}</dt>
                <dd className="mt-1 text-mist">{f.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-mist">
            Sri Lankan food can be spicy. Let us know about dietary requirements when planning your tour.
          </p>
        </div>
      </section>

      <ContactBand title="Have a question about travelling with a group?" />
    </main>
  );
}
