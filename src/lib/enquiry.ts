import { z } from "zod";
import { contact, locations } from "@/data/site";
import { categories, tours, type CategoryKey } from "@/data/tours";

/** Where new enquiries are delivered. Override with ENQUIRY_TO_EMAIL (server only). */
export const COMPANY_EMAIL = contact.email;

export const tourTypeOptions = categories.map((c) => ({ value: c.key, label: c.label }));

export const tourOptions = tours.map((t) => ({ value: t.slug, label: t.shortTitle, category: t.category }));

export const locationOptions = locations.map((l) => ({ value: l.name, label: l.name }));

const tourTypes = categories.map((c) => c.key) as [CategoryKey, ...CategoryKey[]];

export const enquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Enter your full name")
      .max(150)
      .refine((v) => !/[\r\n]/.test(v), "Enter your name on one line"),
    email: z.string().trim().max(254).pipe(z.email("Enter a valid email")),
    phone: z.string().trim().max(50).optional(),
    tourType: z.enum(tourTypes, { message: "Select a tour type" }),
    tour: z.string().trim().max(100).optional(),
    preferredLocations: z
      .array(z.string().refine((name) => locations.some((l) => l.name === name), "Select a valid location"))
      .min(1, "Select at least one location")
      .max(locations.length),
    groupSize: z
      .string()
      .trim()
      .regex(/^\d+$/, "Enter a whole-number group size")
      .refine((v) => Number.isSafeInteger(Number(v)) && Number(v) > 0, "Group size must be at least 1"),
    travelDates: z.string().trim().max(100).optional(),
    message: z.string().trim().min(10, "Tell us a little about your trip").max(5000),
    /** Honeypot: hidden from people, so anything here means a bot filled the form. */
    company: z.string().max(200).optional(),
  })
  .refine((v) => !v.tour || tours.some((t) => t.slug === v.tour && t.category === v.tourType), {
    path: ["tour"],
    message: "Pick a tour from the selected tour type",
  });

export type EnquiryBody = z.infer<typeof enquirySchema>;
