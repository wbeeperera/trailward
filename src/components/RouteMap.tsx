import Image from "next/image";
import type { ReactNode } from "react";
import { ISLAND } from "@/lib/geo";

/**
 * The island map beside the section heading and the tour's stops, drawn as a
 * connected journey line. `children` is the heading block shown above the stops.
 */
export default function RouteMap({
  route,
  title,
  days,
  children,
}: {
  route: string[];
  title: string;
  days: number;
  children: ReactNode;
}) {
  // Number each place once, in the order it is first visited.
  const stops = [...new Set(route)];
  // Long routes split into two columns; the first column ends at `perCol`.
  const perCol = stops.length > 8 ? Math.ceil(stops.length / 2) : stops.length;

  return (
    <div className="grid items-center gap-12 md:grid-cols-[minmax(0,320px)_1fr] lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-24">
      <div
        className="relative mx-auto w-full max-w-[280px] md:max-w-none"
        style={{ aspectRatio: `${ISLAND.w} / ${ISLAND.h}` }}
      >
        <Image
          src={ISLAND.src}
          alt={`Map of Sri Lanka for the ${title}`}
          fill
          sizes="(min-width: 1024px) 400px, 320px"
          className="object-contain drop-shadow-[0_24px_30px_rgba(10,42,102,0.25)]"
        />
      </div>

      <div>
        {children}

        <dl className="mt-10 flex gap-10 border-y border-deep/10 py-5">
          {[
            ["Days", days],
            ["Stops", stops.length],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">{label}</dt>
              <dd className="display mt-1 text-4xl text-deep">{value}</dd>
            </div>
          ))}
        </dl>

        <ol
          className="mt-8 sm:grid sm:grid-flow-col sm:gap-x-12"
          style={{ gridTemplateRows: `repeat(${perCol}, auto)` }}
        >
          {stops.map((name, i) => (
            <li key={name} className="relative flex items-center gap-4 pb-5">
              {/* Line joining this stop to the next one */}
              {i < stops.length - 1 && (
                <span
                  aria-hidden
                  className={`absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5 bg-brand/30 ${
                    i === perCol - 1 ? "sm:hidden" : "" // end of the first column
                  }`}
                />
              )}
              <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white ring-4 ring-sky">
                {i + 1}
              </span>
              <span className="text-lg font-medium text-deep">{name}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
