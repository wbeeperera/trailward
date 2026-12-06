import { NextResponse, type NextRequest } from "next/server";
import { COMPANY_EMAIL, enquirySchema } from "@/lib/enquiry";
import { buildEnquiryEmail } from "@/lib/enquiry-email";
import { getEnquiryTransport } from "@/lib/mailer";

function logMailFailure(stage: string, error: unknown) {
  const code = typeof error === "object" && error !== null && "code" in error ? error.code : "UNKNOWN";
  console.error(`Enquiry ${stage} failed`, { code });
}

function isAccepted(accepted: (string | { address: string })[], target: string) {
  return accepted.some((a) => (typeof a === "string" ? a : a.address).toLowerCase() === target.toLowerCase());
}

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Check your enquiry details" }, { status: 400 });
  }
  const body = parsed.data;

  // Honeypot filled: pretend it worked so bots don't retry, but send nothing.
  if (body.company) {
    return NextResponse.json({ ok: true, customerCopySent: false });
  }

  const companyEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || COMPANY_EMAIL;

  try {
    const { transporter, senderAddress } = getEnquiryTransport();

    const companyResult = await transporter.sendMail({
      from: { name: `${body.name} via Trailward`, address: senderAddress },
      to: companyEmail,
      replyTo: body.email,
      ...buildEnquiryEmail(body, "company", companyEmail),
    });
    if (!isAccepted(companyResult.accepted as (string | { address: string })[], companyEmail)) {
      throw new Error("Company recipient was not accepted");
    }

    try {
      const customerResult = await transporter.sendMail({
        from: { name: "Trailward", address: senderAddress },
        to: body.email,
        replyTo: companyEmail,
        ...buildEnquiryEmail(body, "customer", companyEmail),
      });
      if (!isAccepted(customerResult.accepted as (string | { address: string })[], body.email)) {
        throw new Error("Customer recipient was not accepted");
      }
      return NextResponse.json({ ok: true, customerCopySent: true });
    } catch (error) {
      logMailFailure("customer copy", error);
      return NextResponse.json({ ok: true, customerCopySent: false });
    }
  } catch (error) {
    logMailFailure("company delivery", error);
    return NextResponse.json({ ok: false, error: "Failed to send enquiry" }, { status: 500 });
  }
}
