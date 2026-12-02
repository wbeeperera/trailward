import { contact } from "@/data/site";
import { CompassMark } from "@/components/SectionLabel";

export default function ContactBand({ title = "Want to shape a tour around your group?" }: { title?: string }) {
  return (
    <section className="bg-blue px-6 py-20 text-white md:px-12">
      <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <CompassMark className="h-6 w-6 text-white/70" />
          <h2 className="headline mt-6 max-w-3xl text-4xl md:text-6xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            Every itinerary can be adjusted for dates, group size, fixtures and budget. Talk to our team in Sri Lanka.
          </p>
        </div>
        <div className="space-y-4 text-xl md:text-2xl">
          <a href={contact.phoneHref} className="block font-semibold hover:underline">{contact.phone}</a>
          <a href={`mailto:${contact.email}`} className="block font-semibold hover:underline">{contact.email}</a>
          <p className="text-base text-white/75">{contact.addressLines.join(" ")}</p>
        </div>
      </div>
    </section>
  );
}
