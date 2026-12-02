import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import { guide } from "@/data/site";

export default function Guide() {
  return (
    <section className="grid border-b border-line bg-sky lg:grid-cols-2">
      <div className="grid grid-cols-2 lg:order-none">
        {guide.places.map((p, i) => (
          <div
            key={p.name}
            className={`border-sky-2 p-4 md:p-8 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""}`}
          >
            <div className="group relative aspect-[4/5] overflow-hidden">
              <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 to-transparent text-white p-4 pt-16 md:p-6 md:pt-20">
                <p className="text-lg font-semibold md:text-xl">{p.name}</p>
                <p className="text-xs text-white/80 md:text-sm">{p.tag}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col border-t border-sky-2 px-6 py-16 md:px-12 lg:border-l lg:border-t-0 lg:py-10">
        <SectionLabel>Explore Guide</SectionLabel>
        <h2 className="headline mt-10 text-deep text-5xl md:text-7xl">{guide.title}</h2>
        <div className="mt-auto grid gap-10 pt-16 sm:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-deep">Know before you go</h3>
            <p className="mt-3 text-mist">{guide.intro}</p>
          </div>
          <div className="flex flex-col justify-end">
            <Link
              href="/explore-guide"
              className="group flex items-center justify-between rounded-full bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-deep"
            >
              Open the Explore Guide
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
