import Image from "next/image";
import { places } from "@/data/places";
import { ISLAND, toPx } from "@/lib/geo";

/**
 * Draws a tour's route on the island: a dashed line through each stop in order,
 * with numbered markers on every distinct place.
 */
export default function RouteMap({ route, title }: { route: string[]; title: string }) {
  const points = route.map((name) => {
    const p = places[name];
    if (!p) throw new Error(`RouteMap: no coordinates for "${name}"`);
    return { name, ...toPx(p.lat, p.lon) };
  });

  // Number each place once, in the order it is first visited.
  const stops: typeof points = [];
  for (const p of points) if (!stops.some((s) => s.name === p.name)) stops.push(p);

  const path = points
    .map((p, i) => {
      if (i === 0) return `M${p.x},${p.y}`;
      // Gentle curve between stops so the line reads as a journey, not a grid.
      const prev = points[i - 1];
      const mx = (prev.x + p.x) / 2 + (p.y - prev.y) * 0.12;
      const my = (prev.y + p.y) / 2 - (p.x - prev.x) * 0.12;
      return `Q${mx},${my} ${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <figure className="grid items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr] lg:gap-20">
      <div className="relative mx-auto w-full max-w-[340px]" style={{ aspectRatio: `${ISLAND.w} / ${ISLAND.h}` }}>
        <Image
          src={ISLAND.src}
          alt={`Map of Sri Lanka showing the ${title} route`}
          fill
          sizes="340px"
          className="object-contain drop-shadow-[0_24px_30px_rgba(10,42,102,0.25)]"
        />
        <svg viewBox={`0 0 ${ISLAND.w} ${ISLAND.h}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path d={path} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
          <path d={path} fill="none" stroke="#1e73e8" strokeWidth="2.5" strokeDasharray="6 5" strokeLinecap="round" strokeLinejoin="round" />
          {stops.map((s, i) => (
            <g key={s.name} transform={`translate(${s.x} ${s.y})`}>
              <circle r="10" fill="#f57421" stroke="#fff" strokeWidth="2" />
              <text textAnchor="middle" dy="3.6" fontSize="10" fontWeight="700" fill="#fff">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <figcaption>
        <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {stops.map((s, i) => (
            <li key={s.name} className="flex items-center gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
              <span className="font-medium text-deep">{s.name}</span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
