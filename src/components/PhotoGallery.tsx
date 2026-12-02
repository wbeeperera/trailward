import Image from "next/image";
import SectionLabel from "@/components/SectionLabel";
import type { Photo } from "@/data/gallery";

/** Masonry-style gallery that keeps each photo's own proportions. */
export default function PhotoGallery({
  label,
  title,
  intro,
  photos,
  tone = "white",
}: {
  label: string;
  title: string;
  intro?: string;
  photos: Photo[];
  tone?: "white" | "sky";
}) {
  return (
    <section className={`border-b border-line px-6 py-24 md:px-12 ${tone === "sky" ? "bg-sky" : "bg-white"}`}>
      <div className="grid items-end gap-6 lg:grid-cols-2">
        <div>
          <SectionLabel>{label}</SectionLabel>
          <h2 className="display mt-8 text-5xl text-deep md:text-7xl">{title}</h2>
        </div>
        {intro && <p className="max-w-lg text-lg text-mist">{intro}</p>}
      </div>

      <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {photos.map((ph) => (
          <figure key={ph.src} className="group mb-5 break-inside-avoid overflow-hidden">
            <div className="relative overflow-hidden">
              <Image
                src={ph.src}
                alt={ph.alt}
                width={ph.w}
                height={ph.h}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 text-sm font-medium text-deep">{ph.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
