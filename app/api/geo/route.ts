import { NextResponse } from "next/server";

// Nikad se ne kesira: drzava zavisi od posetioca (njegovog IP-ja).
export const dynamic = "force-dynamic";

// Vraca ISO kod drzave posetioca. Na Cloudflare-u dolazi iz zaglavlja `CF-IPCountry`.
// Lokalno (dev) tog zaglavlja nema, pa se vraca "" - sto CookieConsent tretira kao
// VAN Srbije (stroza, EU varijanta merenja).
export function GET(request: Request) {
  const drzava = (request.headers.get("cf-ipcountry") || "").toUpperCase();
  return NextResponse.json(
    { drzava },
    { headers: { "Cache-Control": "no-store" } },
  );
}
