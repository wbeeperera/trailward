import Image from "next/image";
import { focus } from "@/lib/focus";
import SectionLabel from "@/components/SectionLabel";
import { about } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line bg-sky px-6 py-24 md:px-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_3fr]">
        <SectionLabel>About Us</SectionLabel>
        <h2 className="headline max-w-5xl text-deep text-4xl md:text-6xl lg:text-7xl">
          Not just trips — journeys that build{" "}
          <span className="font-serif font-normal italic text-blue">teams, minds</span> and memories
        </h2>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[560px]">
          <Image src={about.image} style={focus(about.image)} alt={about.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col">
          <p className="text-2xl font-medium leading-snug tracking-tight text-deep md:text-[28px]">
            <span className="inline-block w-16" />
            {about.body}
          </p>
          <dl className="mt-auto grid gap-8 pt-14 sm:grid-cols-3">
            {about.stats.map((s) => (
              <div key={s.label} className="border-t border-sky-2 pt-6">
                <dt className="display text-6xl text-blue md:text-7xl">{s.value}</dt>
                <dd className="mt-4 text-mist">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
