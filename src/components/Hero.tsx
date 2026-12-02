"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/site";

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-svh items-end overflow-hidden">
      {heroSlides.map((s, i) => (
        <Image
          key={s.image}
          src={s.image}
          alt={s.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-[opacity,transform] duration-[1600ms] ease-out ${
            i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-deep/55 via-deep/15 to-deep/85" />

      <div className="relative w-full px-6 pb-14 pt-40 text-white text-center md:px-12">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.3em] text-white/80">
          Sports <span className="text-sky-2">•</span> Education <span className="text-sky-2">•</span> Leisure
        </p>
        <h1 className="display text-[22vw] md:text-[15vw] xl:text-[13rem]">Sri Lanka</h1>
        <p className="headline mx-auto mt-6 max-w-3xl text-balance text-2xl md:text-4xl">
          Travel with purpose. Fixtures, field trips and adventures for groups, planned end to end.
        </p>
        <Link
          href="/#tours"
          className="mt-10 inline-flex items-center gap-4 rounded-full bg-white py-4 pl-8 pr-6 font-semibold text-deep transition-colors hover:bg-blue hover:text-white"
        >
          Explore Tours
          <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-blue text-xs text-white">→</span>
        </Link>

        {/* Category indicator, one per slide */}
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4 text-left">
          {heroSlides.map((s, i) => (
            <button
              key={s.category}
              type="button"
              onClick={() => setActive(i)}
              className="group text-left"
              aria-label={`Show ${s.category} tours image`}
              aria-pressed={i === active}
            >
              <span className="block h-0.5 w-full overflow-hidden bg-white/20">
                <span
                  key={i === active ? `on-${active}` : "off"}
                  className={`block h-full bg-white ${i === active ? "hero-progress" : "w-0"}`}
                />
              </span>
              <span className={`mt-3 block text-sm font-semibold ${i === active ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                {s.category}
              </span>
              <span className="hidden text-xs text-white/50 sm:block">{s.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
