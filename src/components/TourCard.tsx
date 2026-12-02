import Image from "next/image";
import { focus } from "@/lib/focus";
import Link from "next/link";
import { tourHref, type Tour } from "@/data/tours";

export default function TourCard({ tour }: { tour: Tour }) {
  return (
    <Link href={tourHref(tour)} className="group flex h-full flex-col bg-white">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={tour.image}
          style={focus(tour.image)}
          alt={tour.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-deep">
          {tour.days} Days / {tour.nights} Nights
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <h3 className="headline text-2xl text-deep md:text-3xl">{tour.shortTitle}</h3>
        <p className="mt-3 text-sm text-mist">{tour.places.join(" • ")}</p>
        <p className="mt-5 flex items-center gap-2 text-sm font-medium text-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-blue" aria-hidden />
          {tour.keyFact}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-blue">
          View itinerary <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
