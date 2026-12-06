import { NextResponse } from "next/server";

// Public country + calling-code list (no API key). Override with COUNTRIES_API_URL.
const DEFAULT_COUNTRIES_API_URL = "https://countriesnow.space/api/v0.1/countries/codes";

type CountryCodeRecord = { name?: unknown; code?: unknown; dial_code?: unknown };

export async function GET() {
  const apiUrl = process.env.COUNTRIES_API_URL?.trim() || DEFAULT_COUNTRIES_API_URL;

  try {
    const response = await fetch(apiUrl, { next: { revalidate: 86400 } });
    if (!response.ok) throw new Error(`Country API returned ${response.status}`);

    const result = (await response.json()) as { error?: unknown; data?: unknown };
    if (result.error !== false || !Array.isArray(result.data)) {
      throw new Error("Country API returned an invalid response");
    }

    const countries = (result.data as CountryCodeRecord[]).filter(
      (c) => typeof c.name === "string" && typeof c.code === "string" && typeof c.dial_code === "string",
    );

    return NextResponse.json({ data: countries }, { headers: { "Cache-Control": "public, s-maxage=86400" } });
  } catch {
    return NextResponse.json({ error: "Unable to load country data." }, { status: 502 });
  }
}
