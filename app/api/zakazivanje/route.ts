import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";
import { PRIJAVA_COOKIE, PRIJAVA_COOKIE_MAX_AGE } from "@/lib/prijava";

// Cloudflare Turnstile. Fallback je zvanicni TEST secret (uvek prolazi), pa forma
// radi i pre podesavanja. Pravi tajni kljuc ide u TURNSTILE_SECRET_KEY.
async function verifyTurnstile(token: string): Promise<boolean> {
  if (!token) return false;
  const secret = process.env.TURNSTILE_SECRET_KEY || "1x0000000000000000000000000000000AA";
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const outcome = (await res.json()) as { success: boolean };
    return outcome.success === true;
  } catch {
    return false;
  }
}

// Uspeh nosi jednokratnu propusnicu za /hvala (videti lib/prijava.ts).
function uspeh() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(PRIJAVA_COOKIE, "1", {
    path: "/",
    maxAge: PRIJAVA_COOKIE_MAX_AGE,
    httpOnly: true,
    sameSite: "lax",
    secure: true,
  });
  return response;
}

// Zahtev za servis bele tehnike. Validira i salje email preko Resend-a.
// Podesiti (wrangler.toml [vars] + secret):
//   RESEND_API_KEY=...  PRIJAVE_FROM=prijave@novatehservis.com  PRIJAVE_TO=info@novatehservis.com
export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Neispravan zahtev." }, { status: 400 });
  }

  // Honeypot: popunjen samo od botova. Cutke "uspemo" bez slanja.
  if (String(data.vebsajt || "").trim()) {
    return uspeh();
  }

  const ime = String(data.ime || "").trim();
  const telefon = String(data.telefon || "").trim();
  const email = String(data.email || "").trim();
  const uredjaj = String(data.uredjaj || "").trim();
  const brend = String(data.brend || "").trim();
  const adresa = String(data.adresa || "").trim();
  const opis = String(data.opis || "").trim();
  const tema = String(data.tema || "Zakazivanje servisa").trim();
  const turnstileToken = String(data.turnstileToken || "");

  if (ime.length < 2) {
    return NextResponse.json({ ok: false, error: "Unesite svoje ime." }, { status: 422 });
  }
  if (telefon.length < 5 && email.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Unesite telefon ili email da vas kontaktiramo." },
      { status: 422 },
    );
  }

  const covek = await verifyTurnstile(turnstileToken);
  if (!covek) {
    return NextResponse.json(
      { ok: false, error: "Provera nije prošla. Osvežite stranicu i pokušajte ponovo." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.PRIJAVE_FROM || "NovaTeh Servis <onboarding@resend.dev>";
  const to = (process.env.PRIJAVE_TO || site.email)
    .split(",")
    .map((adresa) => adresa.trim())
    .filter(Boolean);

  // Bez kljuca (npr. lokalni dev) samo potvrdi, ne salji.
  if (!apiKey) {
    console.warn("RESEND_API_KEY nije podesen, zahtev nije poslat mejlom.");
    return uspeh();
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email.includes("@") ? email : undefined,
      subject: `${tema}: ${ime}`,
      text: [
        `Tema: ${tema}`,
        `Ime: ${ime}`,
        `Telefon: ${telefon || "-"}`,
        `Email: ${email || "-"}`,
        `Uredjaj: ${uredjaj || "nije naveden"}`,
        `Brend: ${brend || "nije naveden"}`,
        `Adresa: ${adresa || "nije navedena"}`,
        `Opis kvara: ${opis || "-"}`,
      ].join("\n"),
    });
    if (error) {
      console.error("Resend greska:", error);
      return NextResponse.json(
        { ok: false, error: "Trenutno ne mozemo da posaljemo zahtev. Pozovite nas ili pokusajte kasnije." },
        { status: 502 },
      );
    }
    return uspeh();
  } catch (e) {
    console.error("Greska pri slanju:", e);
    return NextResponse.json(
      { ok: false, error: "Doslo je do greske. Pokusajte ponovo ili nas pozovite." },
      { status: 500 },
    );
  }
}
