import { NextRequest, NextResponse } from "next/server";
import { processAgentContact } from "@/lib/agent-contact-core";

// Agent front door (REST). Za razliku od forme nema Turnstile, jer ga agent ne moze
// resiti. Zloupotreba je ograbljena double opt-in-om: nista ne stize timu ovde.
// Jezgro validira, ogranicava ucestalost i salje potpisan potvrdni link vlasniku.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400, headers: CORS });
  }

  const clientIp = req.headers.get("cf-connecting-ip") ?? undefined;
  const result = await processAgentContact(body, clientIp);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.code, headers: CORS });
  }
  return NextResponse.json({ status: result.status, message: result.message }, { status: 202, headers: CORS });
}
