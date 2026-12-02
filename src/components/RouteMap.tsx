import Image from "next/image";
import { ISLAND } from "@/lib/geo";

/** The island map beside a numbered list of the tour's stops. */
export default function RouteMap({ route, title }: { route: string[]; title: string }) {
  // Number each place once, in the order it is first visited.
  const stops = [...new Set(route)];

  return (
    <figure className="grid items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr] lg:gap-20">
      <div className="relative mx-auto w-full max-w-[340px]" style={{ aspectRatio: `${ISLAND.w} / ${ISLAND.h}` }}>
        <Image
          src={ISLAND.src}
          alt={`Map of Sri Lanka for the ${title}`}
          fill
          sizes="340px"
          className="object-contain drop-shadow-[0_24px_30px_rgba(10,42,102,0.25)]"
        />
      </div>

      <figcaption>
        <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {stops.map((name, i) => (
            <li key={name} className="flex items-center gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
              <span className="font-medium text-deep">{name}</span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
