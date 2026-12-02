import Image from "next/image";
import { focus } from "@/lib/focus";
import Link from "next/link";

type Crumb = { label: string; href?: string };

export default function PageHero({
  image,
  alt,
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[72svh] items-end overflow-hidden text-white">
      <Image src={image} style={focus(image)} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-deep/60 via-deep/25 to-deep/90" />

      <div className="relative w-full px-6 pb-14 pt-36 md:px-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/75">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-sky-2">{eyebrow}</p>
        )}
        <h1 className="display max-w-5xl text-5xl md:text-7xl lg:text-8xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
