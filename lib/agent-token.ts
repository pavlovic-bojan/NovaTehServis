// Stateless, signed tokens for the agent-contact double opt-in. A pending request
// is HMAC-signed into the confirmation link, so no database is needed on Cloudflare
// Workers: the confirm endpoint re-verifies the signature instead of looking
// anything up. Uses Web Crypto, available in Workers and Node.

function b64urlFromBytes(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function bytesFromB64url(input: string): Uint8Array {
  let s = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = s.length % 4 ? 4 - (s.length % 4) : 0;
  s += "=".repeat(pad);
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

// Vraca tajni kljuc za potpisivanje, ili null ako nije podesen u produkciji. Tada
// pozivalac mora da ugasi funkciju, da se slab fallback nikad ne koristi za prave tokene.
export function getAgentContactSecret(): string | null {
  const secret = process.env.AGENT_TOKEN_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV !== "production") return "dev-only-insecure-agent-contact-secret";
  return null;
}

export async function signPayload(obj: unknown, secret: string): Promise<string> {
  const payload = b64urlFromBytes(new TextEncoder().encode(JSON.stringify(obj)));
  const key = await hmacKey(secret);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)));
  return `${payload}.${b64urlFromBytes(sig)}`;
}

export async function verifyPayload<T>(token: string, secret: string): Promise<T | null> {
  const dot = token.indexOf(".");
  if (dot < 1) return null;
  const payload = token.slice(0, dot);
  const sigPart = token.slice(dot + 1);
  const key = await hmacKey(secret);
  const expected = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload)));
  const got = bytesFromB64url(sigPart);
  if (expected.length !== got.length) return null;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected[i] ^ got[i];
  if (diff !== 0) return null;
  try {
    return JSON.parse(new TextDecoder().decode(bytesFromB64url(payload))) as T;
  } catch {
    return null;
  }
}
