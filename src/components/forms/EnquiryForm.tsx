"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { locations } from "@/data/site";
import { tours, type CategoryKey } from "@/data/tours";
import {
  COMPANY_EMAIL,
  enquirySchema,
  locationOptions,
  tourOptions,
  tourTypeOptions,
  type EnquiryBody,
} from "@/lib/enquiry";

type FormValues = EnquiryBody;
type Option = { value: string; label: string };

type CountryOption = { name: string; code: string; flag: string };
type ApiCountry = { name?: string; code?: string; dial_code?: string };

const defaultCountry: CountryOption = { name: "Sri Lanka", code: "+94", flag: "🇱🇰" };
const fallbackCountries: CountryOption[] = [
  defaultCountry,
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Ireland", code: "+353", flag: "🇮🇪" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "United States", code: "+1", flag: "🇺🇸" },
];

function countryFlag(isoCode: string) {
  const code = isoCode.toUpperCase() === "EL" ? "GR" : isoCode.toUpperCase();
  return String.fromCodePoint(...code.split("").map((letter) => 127397 + letter.charCodeAt(0)));
}

function normalizeCountries(data: ApiCountry[]): CountryOption[] {
  return data
    .flatMap(({ name, code, dial_code }) => (name && code && dial_code ? [{ name, code: dial_code, flag: countryFlag(code) }] : []))
    .sort((a, b) => (a.name === defaultCountry.name ? -1 : b.name === defaultCountry.name ? 1 : a.name.localeCompare(b.name)));
}

/** Locations on a tour's route that the form offers, in route order. */
function routeLocations(slug: string) {
  const tour = tours.find((t) => t.slug === slug);
  if (!tour) return [];
  return [...new Set(tour.route)].filter((name) => locations.some((l) => l.name === name));
}

// Shared styles
const labelClass = "block text-xs font-semibold uppercase tracking-[0.14em] text-deep";
const fieldClass =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3.5 text-ink outline-none transition-colors placeholder:text-mist/70 focus:border-blue";
const popoverClass = "absolute z-20 mt-1.5 w-full overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_40px_-20px_rgba(11,29,64,0.35)]";
const optional = <span className="font-normal normal-case tracking-normal text-mist">(optional)</span>;

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1.5 text-sm text-brand">{message}</p> : null;
}

export default function EnquiryForm({
  initialTourType,
  initialTour,
}: {
  initialTourType?: CategoryKey;
  initialTour?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [countries, setCountries] = useState(fallbackCountries);
  const [selectedCountry, setSelectedCountry] = useState(defaultCountry);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/countries", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Country list unavailable");
        return res.json() as Promise<{ data?: ApiCountry[] }>;
      })
      .then((res) => {
        const options = normalizeCountries(res.data ?? []);
        if (options.length) setCountries(options);
      })
      .catch(() => {
        // Keep the built-in shortlist.
      });
    return () => controller.abort();
  }, []);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      tourType: initialTourType,
      tour: initialTour ?? "",
      preferredLocations: initialTour ? routeLocations(initialTour) : [],
      groupSize: "",
      message: "",
      company: "",
    },
  });

  const message = useWatch({ control, name: "message" }) ?? "";
  const tourType = useWatch({ control, name: "tourType" });
  const toursForType: Option[] = tourOptions.filter((t) => t.category === tourType);

  async function onSubmit(values: FormValues) {
    setSendError(false);
    const phone = values.phone?.trim();
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          tour: values.tour || undefined,
          phone: phone ? `${selectedCountry.code} ${phone}` : undefined,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error("Send failed");
    } catch {
      setSendError(true);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-line bg-sky p-10 text-center" role="status">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue text-xl text-white">✓</span>
        <h2 className="headline mt-5 text-3xl text-deep">Thanks, we&apos;ve got it</h2>
        <p className="mt-3 text-mist">Our team will be in touch shortly. A copy of your enquiry is on its way to your inbox.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-7" noValidate>
      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div>
        <label className={labelClass} htmlFor="name">Full name</label>
        <input id="name" autoComplete="name" {...register("name")} className={fieldClass} />
        <FieldError message={errors.name?.message} />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" {...register("email")} className={fieldClass} />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">Phone {optional}</label>
          <CountryCodePicker countries={countries} selected={selectedCountry} onSelect={setSelectedCountry}>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              {...register("phone")}
              className="min-h-[52px] min-w-0 flex-1 bg-transparent px-3 py-3.5 text-ink outline-none"
            />
          </CountryCodePicker>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <span className={labelClass} id="tourType-label">Tour type</span>
          <Controller
            name="tourType"
            control={control}
            render={({ field }) => (
              <SingleSelect
                labelledBy="tourType-label"
                options={tourTypeOptions}
                value={field.value}
                onChange={(next) => {
                  field.onChange(next);
                  const current = getValues("tour");
                  if (current && tours.find((t) => t.slug === current)?.category !== next) setValue("tour", "");
                }}
                placeholder="Sports, educational or leisure"
              />
            )}
          />
          <FieldError message={errors.tourType?.message} />
        </div>
        <div>
          <span className={labelClass} id="tour-label">Tour {optional}</span>
          <Controller
            name="tour"
            control={control}
            render={({ field }) => (
              <SingleSelect
                labelledBy="tour-label"
                options={[{ value: "", label: "Not sure yet" }, ...toursForType]}
                value={field.value}
                disabled={!tourType}
                onChange={(next) => {
                  field.onChange(next);
                  // Suggest the tour's stops if no locations are picked yet.
                  if (next && getValues("preferredLocations").length === 0) {
                    setValue("preferredLocations", routeLocations(next), { shouldValidate: true });
                  }
                }}
                placeholder={tourType ? "Pick a tour or leave open" : "Choose a tour type first"}
              />
            )}
          />
          <FieldError message={errors.tour?.message} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <span className={labelClass} id="groupSize-label">Group size</span>
          <Controller
            name="groupSize"
            control={control}
            render={({ field }) => <GroupSizeStepper labelledBy="groupSize-label" value={field.value} onChange={field.onChange} />}
          />
          <FieldError message={errors.groupSize?.message} />
        </div>
        <div>
          <span className={labelClass} id="travelDates-label">Travel date {optional}</span>
          <Controller
            name="travelDates"
            control={control}
            render={({ field }) => <DatePicker labelledBy="travelDates-label" value={field.value ?? ""} onChange={field.onChange} />}
          />
        </div>
      </div>

      <div>
        <span className={labelClass} id="locations-label">Preferred locations</span>
        <Controller
          name="preferredLocations"
          control={control}
          render={({ field }) => (
            <MultiSelect
              labelledBy="locations-label"
              options={locationOptions}
              value={field.value}
              onChange={field.onChange}
              placeholder="Select places you'd like to visit"
            />
          )}
        />
        <FieldError message={errors.preferredLocations?.message} />
      </div>

      <div>
        <label className={labelClass} htmlFor="message">Tell us about your trip</label>
        <textarea
          id="message"
          rows={5}
          maxLength={5000}
          placeholder="Who's travelling, what you'd love to do, any fixtures or must-sees…"
          {...register("message")}
          className={`${fieldClass} resize-y`}
        />
        <div className="mt-1.5 flex justify-between gap-4 text-xs text-mist" aria-live="polite">
          <span>Minimum 10 characters</span>
          <span>{message.length} / 5,000</span>
        </div>
        <FieldError message={errors.message?.message} />
      </div>

      {sendError && (
        <p className="rounded-xl border border-brand/30 bg-brand/5 px-4 py-3 text-sm text-ink" role="alert">
          Something went wrong sending your enquiry. Please try again, or email us at{" "}
          <a href={`mailto:${COMPANY_EMAIL}`} className="font-semibold text-blue underline">{COMPANY_EMAIL}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex w-full items-center justify-between rounded-full bg-blue px-7 py-4 font-semibold text-white transition-colors hover:bg-deep disabled:opacity-60"
      >
        <span>{isSubmitting ? "Sending…" : "Send enquiry"}</span>
        <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}

/** Closes a popover on outside click or Escape. */
function useDismiss(open: boolean, setOpen: (v: boolean) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);
  return ref;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden className={`shrink-0 text-mist transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function SingleSelect({
  options,
  value,
  onChange,
  placeholder,
  labelledBy,
  disabled,
}: {
  options: Option[];
  value: string | undefined;
  onChange: (value: string) => void;
  placeholder: string;
  labelledBy: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, setOpen);
  const listId = useId();
  const selected = options.find((o) => o.value === value && o.value !== "");

  return (
    <div ref={ref} className="relative mt-2">
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelledBy}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-left outline-none transition-colors focus:border-blue disabled:cursor-not-allowed disabled:bg-sky/60"
      >
        <span className={`truncate ${selected ? "text-ink" : "text-mist"}`}>{selected?.label ?? placeholder}</span>
        <Chevron open={open} />
      </button>

      {open && (
        <ul id={listId} role="listbox" aria-labelledby={labelledBy} className={`${popoverClass} max-h-72 overflow-y-auto py-1`}>
          {options.map((o) => (
            <li key={o.value || "none"} role="option" aria-selected={o.value === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={`block w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-sky ${o.value === value ? "font-semibold text-blue" : "text-ink"}`}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MultiSelect({
  options,
  value,
  onChange,
  placeholder,
  labelledBy,
}: {
  options: Option[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
  labelledBy: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, setOpen);
  const listId = useId();

  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);

  return (
    <div ref={ref} className="relative mt-2">
      <div className="flex min-h-[54px] w-full items-center gap-2 rounded-xl border border-line bg-white py-2 pl-3 pr-2 transition-colors focus-within:border-blue">
        <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
          {value.length === 0 && (
            <button type="button" onClick={() => setOpen(true)} className="px-1 text-left text-mist outline-none" tabIndex={-1}>
              {placeholder}
            </button>
          )}
          {value.map((v) => (
            <span key={v} className="flex items-center gap-1 rounded-full bg-sky py-1 pl-3 pr-1 text-xs font-medium text-deep">
              {options.find((o) => o.value === v)?.label ?? v}
              <button
                type="button"
                onClick={() => toggle(v)}
                aria-label={`Remove ${v}`}
                className="grid h-5 w-5 place-items-center rounded-full text-mist transition-colors hover:bg-white hover:text-brand"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={labelledBy}
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg outline-none transition-colors hover:bg-sky focus-visible:ring-2 focus-visible:ring-blue"
        >
          <Chevron open={open} />
        </button>
      </div>

      {open && (
        <ul id={listId} role="listbox" aria-multiselectable aria-labelledby={labelledBy} className={`${popoverClass} grid max-h-80 overflow-y-auto py-1 sm:grid-cols-2`}>
          {options.map((o) => (
            <li key={o.value}>
              <label className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-sm text-ink transition-colors hover:bg-sky">
                <input type="checkbox" checked={value.includes(o.value)} onChange={() => toggle(o.value)} className="h-4 w-4 accent-blue" />
                {o.label}
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function GroupSizeStepper({
  value,
  onChange,
  labelledBy,
}: {
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
}) {
  const n = Number(value) || 0;
  const set = (next: number) => onChange(next > 0 ? String(next) : "");

  return (
    <div className="mt-2 flex w-full items-stretch overflow-hidden rounded-xl border border-line bg-white transition-colors focus-within:border-blue">
      <input
        type="text"
        inputMode="numeric"
        aria-labelledby={labelledBy}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ""))}
        placeholder="e.g. 18"
        className="w-full bg-transparent px-4 py-3.5 text-ink outline-none placeholder:text-mist/70"
      />
      <div className="flex flex-col border-l border-line">
        <button type="button" aria-label="Increase group size" onClick={() => set(n + 1)} className="flex flex-1 items-center justify-center px-3 text-mist transition-colors hover:bg-sky hover:text-blue">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden><path d="M1 5L5 1L9 5" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
        <button type="button" aria-label="Decrease group size" onClick={() => set(n - 1)} className="flex flex-1 items-center justify-center border-t border-line px-3 text-mist transition-colors hover:bg-sky hover:text-blue">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
      </div>
    </div>
  );
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Parse YYYY-MM-DD as a local date (new Date("YYYY-MM-DD") would be UTC). */
function parseIso(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function DatePicker({
  value,
  onChange,
  labelledBy,
}: {
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
}) {
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => (value ? parseIso(value) : new Date()));
  const ref = useDismiss(open, setOpen);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const atCurrentMonth = year === today.getFullYear() && month === today.getMonth();

  const toIso = (day: number) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const display = value ? (() => { const d = parseIso(value); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; })() : "";

  return (
    <div ref={ref} className="relative mt-2">
      <button
        type="button"
        aria-labelledby={labelledBy}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl border border-line bg-white px-4 py-3.5 text-left outline-none transition-colors focus:border-blue"
      >
        <span className={value ? "text-ink" : "text-mist"}>{display || "Select a date"}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-mist" aria-hidden>
          <rect x="1.5" y="2.5" width="13" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M1.5 6H14.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M4.5 1V3.5M11.5 1V3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div className={`${popoverClass} left-0 p-4`}>
          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={atCurrentMonth}
              onClick={() => setViewDate(new Date(year, month - 1, 1))}
              className="rounded-lg p-2 text-mist transition-colors hover:bg-sky hover:text-blue disabled:opacity-30"
              aria-label="Previous month"
            >
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden><path d="M7 1L2 6L7 11" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
            <p className="text-sm font-semibold text-deep" aria-live="polite">{MONTHS[month]} {year}</p>
            <button
              type="button"
              onClick={() => setViewDate(new Date(year, month + 1, 1))}
              className="rounded-lg p-2 text-mist transition-colors hover:bg-sky hover:text-blue"
              aria-label="Next month"
            >
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none" aria-hidden><path d="M1 1L6 6L1 11" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((d) => <span key={d} className="text-xs text-mist">{d}</span>)}
            {Array.from({ length: firstDay }, (_, i) => <span key={`e${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const iso = toIso(day);
              const cell = new Date(year, month, day);
              const isPast = cell < today;
              const isToday = cell.getTime() === today.getTime();
              return (
                <button
                  key={day}
                  type="button"
                  disabled={isPast}
                  aria-label={`${day} ${MONTHS[month]} ${year}`}
                  aria-pressed={iso === value}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`aspect-square rounded-lg text-sm transition-colors ${
                    iso === value ? "bg-blue text-white" : isPast ? "text-mist/40" : isToday ? "font-semibold text-blue hover:bg-sky" : "text-ink hover:bg-sky"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {value && (
            <button type="button" onClick={() => { onChange(""); setOpen(false); }} className="mt-3 text-xs font-medium text-mist underline hover:text-blue">
              Clear date
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function CountryCodePicker({
  countries,
  selected,
  onSelect,
  children,
}: {
  countries: CountryOption[];
  selected: CountryOption;
  onSelect: (country: CountryOption) => void;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useDismiss(open, setOpen);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  const q = query.trim().toLowerCase();
  const filtered = countries.filter((c) => `${c.name} ${c.code}`.toLowerCase().includes(q));
  const isSelected = (c: CountryOption) => c.name === selected.name && c.code === selected.code;

  return (
    <div ref={ref} className="relative mt-2 flex min-h-[54px] w-full rounded-xl border border-line bg-white transition-colors focus-within:border-blue">
      <button
        type="button"
        aria-label={`Country calling code, currently ${selected.name} ${selected.code}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setQuery("");
          setOpen((v) => !v);
        }}
        className="flex min-w-[112px] items-center justify-between gap-2 rounded-l-xl border-r border-line px-3.5 text-sm text-ink outline-none transition-colors hover:bg-sky focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue"
      >
        <span className="flex items-center gap-2">
          <span className="text-lg leading-none">{selected.flag}</span>
          <span>{selected.code}</span>
        </span>
        <Chevron open={open} />
      </button>
      {children}

      {open && (
        <div className={`${popoverClass} left-0 top-full`}>
          <div className="border-b border-line p-2.5">
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or code"
              aria-label="Search countries and calling codes"
              className="w-full rounded-lg border border-line bg-sky/50 px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-mist focus:border-blue"
            />
          </div>
          <ul role="listbox" aria-label="Countries" className="max-h-72 overflow-y-auto py-1">
            {filtered.length ? (
              filtered.map((c) => (
                <li key={`${c.name}-${c.code}`} role="option" aria-selected={isSelected(c)}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(c);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors hover:bg-sky ${isSelected(c) ? "font-semibold text-blue" : "text-ink"}`}
                  >
                    <span className="w-6 text-lg leading-none">{c.flag}</span>
                    <span className="min-w-0 flex-1 truncate">{c.name}</span>
                    <span className="text-mist">{c.code}</span>
                  </button>
                </li>
              ))
            ) : (
              <li className="px-3 py-4 text-sm text-mist">No matching country</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
