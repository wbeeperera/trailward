import SectionLabel from "@/components/SectionLabel";
import { safety } from "@/data/site";

const icons: Record<string, React.ReactNode> = {
  shield: (
    <>
      <path d="M24 5l15 6v11c0 10-6.5 17.5-15 21-8.5-3.5-15-11-15-21V11z" />
      <path d="M17 24l5 5 9-10" />
    </>
  ),
  clipboard: (
    <>
      <path d="M17 8h-5v35h24V8h-5" />
      <path d="M17 5h14v6H17zM17 20h14M17 27h14M17 34h8" />
    </>
  ),
  users: (
    <>
      <circle cx="18" cy="16" r="6" />
      <path d="M6 40c0-7 5.4-12 12-12s12 5 12 12" />
      <circle cx="33" cy="18" r="4.5" />
      <path d="M31 27.5c6 0 11 4 11 11" />
    </>
  ),
  phone: (
    <>
      <rect x="14" y="4" width="20" height="40" rx="3" />
      <path d="M21 38h6M24 14v8l5 3" />
    </>
  ),
};

export default function Safety() {
  return (
    <section id="safety" className="scroll-mt-20 border-b border-line bg-white px-6 py-24 md:px-12">
      <SectionLabel>Safety &amp; Compliance</SectionLabel>
      <div className="mt-8 grid items-end gap-6 lg:grid-cols-2">
        <h2 className="display text-deep text-5xl md:text-7xl lg:text-8xl">Built in, not bolted on</h2>
        <p className="max-w-lg text-lg text-mist">{safety.intro}</p>
      </div>

      <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {safety.items.map((item, i) => (
          <div key={item.title} className="flex flex-col">
            <div className="flex items-start gap-3">
              <svg viewBox="0 0 48 48" className="h-14 w-14 text-blue" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                {icons[item.icon]}
              </svg>
              <span className="text-xs font-semibold text-mist">0{i + 1}</span>
            </div>
            <h3 className="mt-14 text-xl font-semibold tracking-tight text-deep">{item.title}</h3>
            <p className="mt-3 max-w-xs text-mist">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
