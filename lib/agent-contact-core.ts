// Deljeno jezgro za agent-contact (koriste ga REST vrata /api/agent-contact i MCP
// alat /api/mcp). Validira unos, ogranicava ucestalost po primaocu/IP-u i pokrece
// double opt-in (potpise token i posalje korisniku potvrdni link). Nista ne stize
// timu ovde; to se desava tek posle potvrde (app/api/agent-contact/confirm).
import { usluge } from "@/lib/content";
import { sendAgentConfirmation, type AgentLead } from "@/lib/agent-lead";
import { getAgentContactSecret, signPayload } from "@/lib/agent-token";

// Dozvoljene vrednosti za `service`: slugovi usluga + "drugo".
export const SERVICE_KEYS = [...usluge.map((u) => u.slug), "drugo"];

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_RECIPIENT = 3;
const MAX_PER_IP = 10;

// Best-effort ogranicavanje u memoriji (po izolatu). Za strogu kontrolu dodati KV.
const brojaci = new Map<string, { count: number; exp: number }>();

function consume(key: string, max: number, now: number): boolean {
  const entry = brojaci.get(key);
  if (!entry || now > entry.exp) {
    brojaci.set(key, { count: 1, exp: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= max) return false;
  entry.count += 1;
  return true;
}

function rateLimitAllow(email: string, ip?: string): boolean {
  const now = Date.now();
  if (ip && !consume(`ip:${ip}`, MAX_PER_IP, now)) return false;
  return consume(`em:${email}`, MAX_PER_RECIPIENT, now);
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Parsed =
  | { ok: true; lead: AgentLead }
  | { ok: false; error: string };

function parse(input: unknown): Parsed {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Body must be a JSON object." };
  }
  const o = input as Record<string, unknown>;
  const name = String(o.name ?? "").trim();
  const email = String(o.email ?? "").trim().toLowerCase();
  const phone = String(o.phone ?? "").trim();
  const service = String(o.service ?? "").trim();
  const brand = String(o.brand ?? "").trim();
  const address = String(o.address ?? "").trim();
  const message = String(o.message ?? "").trim();

  if (name.length < 2 || name.length > 120) return { ok: false, error: "name: 2-120 chars required." };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "email: valid owner email required." };
  if (!SERVICE_KEYS.includes(service)) {
    return { ok: false, error: `service: one of ${SERVICE_KEYS.join(", ")}.` };
  }
  if (message.length < 10 || message.length > 4000) return { ok: false, error: "message: 10-4000 chars required." };

  return {
    ok: true,
    lead: {
      name,
      email,
      phone: phone || undefined,
      service,
      brand: brand || undefined,
      address: address || undefined,
      message,
      source: "agent",
    },
  };
}

export type AgentContactResult =
  | { ok: true; status: "pending_confirmation"; message: string }
  | { ok: false; code: number; error: string };

const PENDING_MESSAGE =
  "Potvrdni mejl je poslat navedenoj adresi. Zahtev stize timu NovaTeh Servis tek kad ga vlasnik adrese potvrdi. Nikad se ne traze lozinke ni podaci o placanju.";

export async function processAgentContact(
  input: unknown,
  clientIp?: string,
): Promise<AgentContactResult> {
  const secret = getAgentContactSecret();
  if (!secret) return { ok: false, code: 503, error: "Agent contact is not configured on this deployment." };

  const parsed = parse(input);
  if (!parsed.ok) return { ok: false, code: 400, error: `Validation failed. ${parsed.error}` };

  const { lead } = parsed;
  if (!rateLimitAllow(lead.email, clientIp)) {
    return { ok: false, code: 429, error: "Too many requests for this address. Check the inbox and try again later." };
  }

  const token = await signPayload({ ...lead, exp: Date.now() + TOKEN_TTL_MS }, secret);
  const base = process.env.SITE_URL ?? site_url_fallback();
  const confirmUrl = `${base}/api/agent-contact/confirm?token=${encodeURIComponent(token)}`;

  try {
    await sendAgentConfirmation(lead, confirmUrl);
  } catch {
    return { ok: false, code: 502, error: "Could not send the confirmation email." };
  }

  return { ok: true, status: "pending_confirmation", message: PENDING_MESSAGE };
}

function site_url_fallback(): string {
  return "https://novatehservis.com";
}
