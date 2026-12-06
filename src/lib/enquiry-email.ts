import fs from "fs";
import path from "path";
import { contact } from "@/data/site";
import { tours } from "@/data/tours";
import { type EnquiryBody, tourTypeOptions } from "@/lib/enquiry";

const SITE_URL = (process.env.SITE_URL || "https://www.trailward.lk").replace(/\/$/, "");
const LOGO_CID = "logo-light@trailward";

// Trailward palette (mirrors globals.css)
const C = {
  deep: "#0A2A66",
  ink: "#0B1D40",
  blue: "#1E73E8",
  brand: "#F57421",
  sky: "#EEF5FF",
  line: "#DBE5F4",
  mist: "#5A6B8C",
  white: "#FFFFFF",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

export function formatTravelDate(input?: string): string {
  const str = input?.trim();
  if (!str) return "To be confirmed";
  const iso = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!iso) return str;
  const date = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  if (isNaN(date.getTime())) return str;
  const day = date.getDate();
  const suffix = ["th", "st", "nd", "rd"];
  const v = day % 100;
  const ordinal = day + (suffix[(v - 20) % 10] || suffix[v] || suffix[0]);
  return `${ordinal} ${date.toLocaleString("en-GB", { month: "long" })} ${date.getFullYear()}`;
}

export function buildEnquiryEmail(body: EnquiryBody, audience: "company" | "customer", companyEmail: string) {
  const isCustomer = audience === "customer";
  const tourTypeLabel = tourTypeOptions.find((t) => t.value === body.tourType)!.label;
  const tour = body.tour ? tours.find((t) => t.slug === body.tour) : undefined;
  const tourLabel = tour ? tour.title : `${tourTypeLabel} tour`;

  const heading = isCustomer ? "Your Sri Lanka trip starts here." : "A new group. A new journey.";
  const intro = isCustomer
    ? `Hi ${body.name}, thanks for getting in touch. We've received your ${tourTypeLabel.toLowerCase()} tour enquiry and our team will come back to you shortly with next steps for your tailored itinerary.`
    : `${body.name} has sent a ${tourTypeLabel.toLowerCase()} tour enquiry. Review the details below and reply to start planning their trip.`;

  const details: [string, string][] = [
    ["Full name", body.name],
    ["Email", body.email],
    ["Phone", body.phone || "Not provided"],
    ["Tour type", tourTypeLabel],
    ["Tour", tour ? tour.title : "Not decided yet"],
    ["Preferred locations", [...new Set(body.preferredLocations)].join(", ")],
    ["Group size", body.groupSize],
    ["Travel dates", formatTravelDate(body.travelDates)],
  ];

  const rows = details
    .map(
      ([label, value]) => `<tr>
    <th scope="row" align="left" valign="top" style="width:38%;padding:13px 12px 13px 0;border-bottom:1px solid ${C.line};font-size:13px;font-weight:400;color:${C.mist};">${label}</th>
    <td valign="top" style="padding:13px 0;border-bottom:1px solid ${C.line};font-size:14px;color:${C.ink};overflow-wrap:anywhere;word-break:break-word;">${escapeHtml(value)}</td>
  </tr>`,
    )
    .join("");

  const replyTo = isCustomer ? companyEmail : body.email;
  const subject = isCustomer ? "We've received your tour enquiry | Trailward" : `New enquiry: ${tourLabel} (${body.name})`;

  let attachments: { filename: string; content: Buffer; cid: string }[] = [];
  try {
    const logoPath = path.join(process.cwd(), "public/brand/logo-light.png");
    if (fs.existsSync(logoPath)) {
      attachments = [{ filename: "trailward-logo.png", content: fs.readFileSync(logoPath), cid: LOGO_CID }];
    }
  } catch {
    attachments = [];
  }
  const logoSrc = attachments.length ? `cid:${LOGO_CID}` : `${SITE_URL}/brand/logo-light.png`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.sky};color:${C.ink};font-family:Arial,Helvetica,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${isCustomer ? "Your enquiry is with our team. Here is a copy of your trip details." : "A new tour enquiry is ready for your review."}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${C.sky};"><tr><td align="center" style="padding:28px 12px;">
    <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:${C.white};border:1px solid ${C.line};border-top:4px solid ${C.brand};">
      <tr><td style="padding:28px 28px 24px;background:${C.deep};">
        <a href="${SITE_URL}" style="text-decoration:none;"><img src="${logoSrc}" width="150" alt="Trailward" style="display:block;width:150px;max-width:100%;height:auto;border:0;"></a>
        <p style="margin:18px 0 0;color:${C.white};opacity:.8;font-size:11px;letter-spacing:2px;line-height:1.6;">SPORTS · EDUCATIONAL · LEISURE TOURS · SRI LANKA</p>
      </td></tr>
      <tr><td style="padding:32px 28px;">
        <p style="margin:0 0 14px;color:${C.blue};font-size:11px;font-weight:bold;letter-spacing:2px;line-height:1.6;">${isCustomer ? "A TRIP SHAPED AROUND YOUR GROUP" : "NEW TOUR ENQUIRY"}</p>
        <h1 style="margin:0 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:1.15;font-weight:600;color:${C.deep};">${heading}</h1>
        <p style="margin:0 0 28px;font-size:15px;line-height:1.8;color:${C.mist};">${escapeHtml(intro)}</p>
        <h2 style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:22px;color:${C.deep};">Trip details</h2>
        <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;table-layout:fixed;">${rows}</table>
        <h2 style="margin:26px 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:22px;color:${C.deep};">Message</h2>
        <p style="margin:0;padding:18px;background:${C.sky};border-left:3px solid ${C.brand};font-size:14px;line-height:1.8;color:${C.ink};overflow-wrap:anywhere;word-break:break-word;">${escapeHtml(body.message).replace(/\r?\n/g, "<br>")}</p>
        <p style="margin:28px 0 0;"><a href="mailto:${escapeHtml(replyTo)}" style="display:inline-block;padding:14px 24px;background:${C.blue};color:${C.white};text-decoration:none;font-size:14px;font-weight:bold;border-radius:999px;">${isCustomer ? "Talk to our team" : "Reply to the customer"}</a></p>
        ${isCustomer ? `<p style="margin:24px 0 0;color:${C.mist};font-size:14px;line-height:1.8;">Purposeful journeys, planned and run by our team on the ground.<br>The Trailward team</p>` : ""}
      </td></tr>
      <tr><td style="padding:24px 28px;background:${C.deep};border-top:3px solid ${C.brand};color:${C.white};font-size:12px;line-height:1.8;">
        <strong>Trailward</strong><br>${contact.addressLines.map(escapeHtml).join(" ")}<br>${escapeHtml(contact.phone)}<br>
        <a href="mailto:${escapeHtml(companyEmail)}" style="color:${C.white};text-decoration:underline;">${escapeHtml(companyEmail)}</a><br>
        <a href="${SITE_URL}" style="color:${C.white};text-decoration:underline;">Explore Trailward tours</a>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;

  const text = [
    "TRAILWARD",
    "Sports · Educational · Leisure tours · Sri Lanka",
    "",
    heading,
    intro,
    "",
    "Trip details",
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message",
    body.message,
    "",
    isCustomer ? "Talk to our team:" : "Reply to the customer:",
    replyTo,
    "",
    "Trailward",
    contact.addressLines.join(" "),
    contact.phone,
    companyEmail,
    SITE_URL,
  ].join("\n");

  return { subject, html, text, attachments };
}
