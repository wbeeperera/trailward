import Image from "next/image";
import { focus } from "@/lib/focus";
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
              <Image src={p.image} style={focus(p.image)} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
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
        <p className="mt-6 max-w-lg text-lg text-mist">{guide.intro}</p>

        <ol className="mb-10 mt-12 border-t border-sky-2">
          {guide.chapters.map((c, i) => (
            <li key={c.id} className="border-b border-sky-2">
              <Link
                href={`/explore-guide#${c.id}`}
                className="group flex items-center gap-6 py-4 transition-colors hover:text-blue"
              >
                <span className="w-8 text-sm font-medium text-mist">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className="block text-xl font-semibold text-deep transition-colors group-hover:text-blue md:text-2xl">
                    {c.title}
                  </span>
                </span>
                <span aria-hidden className="text-xl text-blue transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ol>

        <Link
          href="/explore-guide"
          className="group mt-auto flex items-center justify-between self-start rounded-full bg-blue px-6 py-4 font-semibold text-white transition-colors hover:bg-deep sm:min-w-80"
        >
          Open the Explore Guide
          <span aria-hidden className="ml-6 transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}
