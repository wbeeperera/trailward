import Image from "next/image";
import Link from "next/link";
import { featuredTours } from "@/data/site";

const icons = {
  route: (
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
  ),
  calendar: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />,
  group: (
    <path d="M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 6.5M18 14.5a6.5 6.5 0 013.5 5.5" />
  ),
  star: <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" />,
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-blue" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      {icons[name]}
    </svg>
  );
}

export default function FeaturedTours() {
  return (
    <section className="border-b border-line bg-white">
      <div className="grid items-end gap-6 px-6 pb-20 pt-24 md:px-12 lg:grid-cols-2">
        <h2 className="display text-deep text-5xl md:text-7xl lg:text-8xl">Featured Tours</h2>
        <p className="max-w-lg text-lg text-mist">
          Ready-made itineraries that we tailor to your group — fixtures, school visits, adventure and rest in the right balance.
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
              <ul className="mt-auto space-y-3 pt-10 text-sm">
                <li className="flex items-center justify-between gap-3">
                  <span>{t.route}</span>
                  <Icon name="route" />
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>{t.duration}</span>
                  <Icon name="calendar" />
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>{t.groupFit}</span>
                  <Icon name="group" />
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span className="font-medium text-deep">{t.highlight}</span>
                  <Icon name="star" />
                </li>
              </ul>
              <Link
                href={t.href}
                className="group mt-8 flex items-center justify-between rounded-full bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-deep"
              >
                View Itinerary
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-auto sm:min-h-[400px]">
              <Image src={t.image} alt={t.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
