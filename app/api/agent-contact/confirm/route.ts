import { NextRequest } from "next/server";
import { notifyFounder, sendAgentConfirmedReceipt, type AgentLead } from "@/lib/agent-lead";
import { getAgentContactSecret, verifyPayload } from "@/lib/agent-token";
import { site } from "@/lib/site";

// Potvrda vlasnika za agentski zahtev. Tek ovde zahtev stize timu. Token se proverava
// protiv HMAC tajne i roka; nema server-side stanja, pa nije potrebna baza.

type SignedLead = AgentLead & { exp: number };

function page(title: string, body: string, status: number): Response {
  const html = `<!DOCTYPE html>
<html lang="sr"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>${title} - ${site.name}</title>
<style>
  body{font-family:system-ui,sans-serif;background:#0d1826;color:#e7ecf3;display:flex;min-height:100vh;margin:0;align-items:center;justify-content:center;padding:24px}
  .card{max-width:440px;text-align:center;background:#122233;border:1px solid #22324a;border-radius:16px;padding:40px}
  h1{color:#2563eb;font-size:22px;margin:0 0 12px}
  p{color:#9aa7ba;line-height:1.6;margin:0 0 20px}
  a{display:inline-block;background:#2563eb;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600}
</style></head>
<body><div class="card"><h1>${title}</h1><p>${body}</p><a href="${site.url}">Idi na ${site.domain}</a></div></body></html>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

export async function GET(req: NextRequest) {
  const secret = getAgentContactSecret();
  if (!secret) return page("Nije dostupno", "Agent contact nije podesen na ovom deploy-u.", 503);

  const token = req.nextUrl.searchParams.get("token");
  if (!token) return page("Neispravan link", "Ovom linku za potvrdu nedostaje token.", 400);

  const data = await verifyPayload<SignedLead>(token, secret);
  if (!data) return page("Neispravan link", "Ovaj link za potvrdu nije validan.", 400);
  if (!data.exp || Date.now() > data.exp) {
    return page("Link je istekao", "Ovaj link za potvrdu je istekao. Zamolite asistenta da ponovo posalje zahtev.", 410);
  }

  const lead: AgentLead = {
    name: data.name,
    email: data.email,
    phone: data.phone,
    service: data.service,
    brand: data.brand,
    address: data.address,
    message: data.message,
    source: "agent",
  };

  try {
    await notifyFounder(lead);
    await sendAgentConfirmedReceipt(lead);
  } catch {
    return page("Doslo je do greske", "Nismo mogli da zavrsimo potvrdu. Pokusajte link ponovo za koji trenutak.", 502);
  }

  return page("Zahtev je potvrdjen", `Hvala. Vas zahtev je poslat timu ${site.name} i javicemo vam se u najkracem roku.`, 200);
}
