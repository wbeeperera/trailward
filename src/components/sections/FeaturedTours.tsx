import Image from "next/image";
import { focus } from "@/lib/focus";
import Link from "next/link";
import { featuredTours } from "@/data/site";

export default function FeaturedTours() {
  return (
    <section className="border-b border-line bg-white">
      <div className="grid items-end gap-6 px-6 pb-20 pt-24 md:px-12 lg:grid-cols-2">
        <h2 className="display text-deep text-5xl md:text-7xl lg:text-8xl">Featured Tours</h2>
        <p className="max-w-lg text-lg text-mist">
          Ready-made itineraries, tailored to your group.
        </p>
      </div>

      <div className="grid border-t border-line lg:grid-cols-2">
        {featuredTours.map((t, i) => (
          <article
            key={t.title}
            className={`grid gap-8 px-6 py-12 sm:grid-cols-2 md:px-12 ${i % 2 === 1 ? "lg:border-l lg:border-line" : ""} ${
              i > 0 ? "border-t border-line" : ""
            } ${i === 1 ? "lg:border-t-0" : ""}`}
          >
            <div className="flex flex-col">
              <span className="mb-4 w-fit rounded-full bg-sky px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue">
                {t.category}
              </span>
              <h3 className="headline text-3xl text-deep md:text-4xl">{t.title}</h3>
              <p className="mb-10 mt-4 text-mist">{t.duration}</p>
              <Link
                href={t.href}
                className="group mt-auto flex items-center justify-between rounded-full bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-deep"
              >
                View Itinerary
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-auto sm:min-h-[400px]">
              <Image src={t.image} style={focus(t.image)} alt={t.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
