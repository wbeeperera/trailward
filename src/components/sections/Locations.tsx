"use client";

import Image from "next/image";
import { focus } from "@/lib/focus";
import { useState } from "react";
import SectionLabel from "@/components/SectionLabel";
import { locations, regions, type Region } from "@/data/site";
import { ISLAND } from "@/lib/geo";

export default function Locations({ videoBackground = false }: { videoBackground?: boolean }) {
  const [region, setRegion] = useState<Region | "All">("All");

  const counts = Object.fromEntries(
    regions.map((r) => [r.name, locations.filter((l) => l.region === r.name).length]),
  ) as Record<Region, number>;

  return (
    <section
      id="locations"
      className="relative scroll-mt-20 overflow-hidden bg-deep text-white lg:h-[calc(100svh-5rem)] lg:min-h-[600px]"
    >
      {videoBackground && (
        <>
          <video
            className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
            src="/videos/ocean-loop.mp4"
            poster="/videos/ocean-loop-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
          {/* Darkens the waves so the copy and map stay readable */}
          <div className="absolute inset-0 bg-deep/55" aria-hidden />
        </>
      )}

      <div className="relative grid lg:h-full lg:grid-cols-[1fr_1fr]">
        {/* Copy + region list */}
        <div className="flex flex-col px-6 pb-12 pt-24 md:px-12 lg:min-h-0 lg:py-[clamp(1.5rem,4svh,3rem)]">
          <SectionLabel>Locations</SectionLabel>
          <h2 className="display mt-8 text-5xl md:text-7xl lg:mt-[clamp(0.75rem,2.5svh,2rem)] lg:text-[clamp(3rem,7.5svh,4.5rem)]">Explore by Region</h2>
          <p className="mt-6 max-w-lg text-lg text-white/85 lg:mt-[clamp(0.75rem,2svh,1.5rem)]">
            {locations.length}+ destinations across four regions.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 lg:mt-[clamp(1rem,2.5svh,2rem)]" role="group" aria-label="Filter by region">
            {(["All", ...regions.map((r) => r.name)] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                aria-pressed={region === r}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  region === r ? "border-white bg-white text-deep" : "border-white/25 text-white/85 hover:border-white/60"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <ul className="mt-10 grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:mt-[clamp(1rem,3svh,2.5rem)] lg:min-h-0 lg:flex-1 lg:grid-rows-2">
            {regions.map((r) => {
              const active = region === r.name;
              return (
                <li key={r.name} className="lg:min-h-0">
                  <button
                    type="button"
                    onClick={() => setRegion(active ? "All" : r.name)}
                    className={`group relative block h-full w-full overflow-hidden text-left transition-colors lg:flex lg:flex-col ${active ? "bg-blue" : "bg-deep"}`}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-0 lg:flex-1">
                      <Image
                        src={r.image}
                        style={focus(r.image)}
                        alt={r.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                          region === "All" || active ? "opacity-100" : "opacity-40 grayscale"
                        }`}
                      />
                    </div>
                    <div className="p-5 lg:px-5 lg:py-3">
                      <div className="flex items-baseline justify-between">
                        <h3 className={`text-lg font-semibold `}>{r.name}</h3>
                        <span className="text-sm text-white/65">/ {counts[r.name]} places</span>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Map */}
        <div className="relative flex items-center justify-center px-6 py-16 lg:min-h-0 lg:border-l lg:border-white/15 lg:py-[clamp(1.5rem,4svh,3rem)]">
          <div
            className="relative w-full max-w-[460px] lg:h-full lg:w-auto lg:max-w-full"
            style={{ aspectRatio: `${ISLAND.w} / ${ISLAND.h}` }}
          >
            <div className="absolute inset-0">
              <Image
                src={ISLAND.src}
                alt="Relief map of Sri Lanka"
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
