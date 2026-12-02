"use client";

import Image from "next/image";
import { useState } from "react";
import SectionLabel from "@/components/SectionLabel";
import { locations, regions, type Region } from "@/data/site";
import { ISLAND, toPercent } from "@/lib/geo";

export default function Locations() {
  const [region, setRegion] = useState<Region | "All">("All");
  const [hovered, setHovered] = useState<string | null>(null);

  const counts = Object.fromEntries(
    regions.map((r) => [r.name, locations.filter((l) => l.region === r.name).length]),
  ) as Record<Region, number>;

  return (
    <section id="locations" className="relative scroll-mt-20 overflow-hidden bg-deep text-white">
      <div className="grid lg:grid-cols-[1fr_1fr]">
        {/* Copy + region list */}
        <div className="flex flex-col px-6 pb-12 pt-24 md:px-12">
          <SectionLabel>Locations</SectionLabel>
          <h2 className="display mt-8 text-5xl md:text-7xl">Explore by Region</h2>
          <p className="mt-6 max-w-lg text-lg text-white/85">
            From ancient capitals to surf towns, our tours cover {locations.length}+ destinations across four
            very different sides of the island.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter map by region">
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

          <ul className="mt-10 grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2">
            {regions.map((r) => {
              const active = region === r.name;
              return (
                <li key={r.name}>
                  <button
                    type="button"
                    onClick={() => setRegion(active ? "All" : r.name)}
                    className={`group relative block h-full w-full overflow-hidden text-left transition-colors ${active ? "bg-blue" : "bg-deep"}`}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={r.image}
                        alt={r.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                          region === "All" || active ? "opacity-100" : "opacity-40 grayscale"
                        }`}
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-baseline justify-between">
                        <h3 className={`text-lg font-semibold `}>{r.name}</h3>
                        <span className="text-sm text-white/65">/ {counts[r.name]} places</span>
                      </div>
                      <p className="mt-1 text-sm text-white/70">{r.blurb}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Map */}
        <div className="relative flex items-center justify-center px-6 py-16 lg:border-l lg:border-white/15">
          <div
            className="relative w-full max-w-[460px]"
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

              {locations.map((l) => {
                const dim = region !== "All" && l.region !== region;
                const isHover = hovered === l.name;
                return (
                  <button
                    key={l.name}
                    type="button"
                    className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 transition-opacity duration-300 ${isHover ? "z-30" : "z-10"} ${dim ? "opacity-20" : "opacity-100"}`}
                    style={toPercent(l.lat, l.lon)}
                    onMouseEnter={() => setHovered(l.name)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(l.name)}
                    onBlur={() => setHovered(null)}
                    aria-label={`${l.name} — ${l.region}: ${l.note}`}
                  >
                    <span className="relative block h-2.5 w-2.5">
                      {!dim && <span className="pulse-ring absolute inset-0 rounded-full bg-brand" />}
                      <span className="absolute inset-0 rounded-full bg-brand shadow-[0_0_14px_4px_rgba(244,122,32,0.55)]" />
                    </span>
                    {isHover && (
                      <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-xl bg-white px-4 py-3 text-left text-deep shadow-xl">
                        <span className="block text-sm font-semibold">{l.name}</span>
                        <span className="block text-xs font-medium text-blue">{l.region}</span>
                        <span className="mt-1 block text-xs text-mist">{l.note}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="absolute bottom-6 right-6 text-xs text-white/60 md:right-12">Hover a point to see what&apos;s there</p>
        </div>
      </div>
    </section>
  );
}
