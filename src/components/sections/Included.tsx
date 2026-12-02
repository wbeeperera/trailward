import Image from "next/image";
import { focus } from "@/lib/focus";
import { included } from "@/data/site";

export default function Included() {
  return (
    <section className="relative overflow-hidden text-white">
      <Image src={included.image} style={focus(included.image)} alt={included.alt} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-deep/80 via-deep/25 to-deep/90" />

      <div className="relative flex min-h-[100svh] flex-col">
        <div className="px-6 pt-24 md:px-12">
          <h2 className="display text-5xl md:text-7xl lg:text-8xl">Every tour, end to end</h2>
          <ul className="mt-12 space-y-1">
            {included.items.map((item) => (
              <li key={item} className="display flex items-baseline gap-3 text-4xl md:text-6xl">
                <span className="font-light text-sky-2">+</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto grid border-t border-white/15 bg-deep/40 backdrop-blur-sm md:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <p className="px-6 py-10 text-xl font-medium leading-snug tracking-tight md:px-12 md:text-2xl">{included.summary}</p>
          {included.steps.map((s) => (
            <div key={s.n} className="border-t border-white/15 px-6 py-10 md:border-l md:border-t-0">
              <p className="display text-5xl md:text-6xl">{s.n}</p>
              <p className="mt-3 font-semibold">{s.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
