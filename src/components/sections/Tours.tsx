import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import { tourCategories } from "@/data/site";

export default function Tours() {
  return (
    <section id="tours" className="scroll-mt-20 border-b border-line bg-white">
      <div className="grid gap-8 px-6 pb-20 pt-24 md:px-12 lg:grid-cols-[1fr_3fr]">
        <SectionLabel>Our Tours</SectionLabel>
        <h2 className="headline max-w-4xl text-deep text-4xl md:text-6xl lg:text-7xl">
          Three ways to experience Sri Lanka, built around your group
        </h2>
      </div>

      <div className="grid border-t border-line md:grid-cols-3">
        {tourCategories.map((t, i) => (
          <Link
            key={t.title}
            href={t.href}
            className={`group block px-6 pb-12 pt-10 md:px-12 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`}
          >
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-semibold tracking-tight text-deep md:text-2xl">{t.title}</h3>
              <span className="text-mist">/ {t.meta}</span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={t.image}
                alt={t.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                style={"position" in t ? { objectPosition: t.position } : undefined}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-6 pt-24 text-white">
                <p className="max-w-xs text-[15px] text-white/90">{t.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-2">
                  View tours <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
