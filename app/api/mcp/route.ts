import { NextRequest, NextResponse } from "next/server";
import { processAgentContact, SERVICE_KEYS } from "@/lib/agent-contact-core";
import { usluge, brendovi } from "@/lib/content";
import { site } from "@/lib/site";

// Minimalni MCP server preko Streamable HTTP (stateless JSON-RPC 2.0), rucno pisan
// da ne trazi SDK i radi na Cloudflare Workers. Izlaze read-only katalog (usluge i
// brendovi) i alat za zahtev za servis koji ide kroz isti double opt-in, pa agent
// ne moze da napravi lead bez potvrde vlasnika adrese.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Mcp-Session-Id, Mcp-Protocol-Version",
};

const PROTOCOL_VERSION = "2025-06-18";

const SERVICES = usluge.map((u) => ({
  key: u.slug,
  name: u.naziv,
  url: `${site.url}/usluge/${u.slug}/`,
  summary: u.kratko,
}));

const BRANDS = brendovi.map((b) => ({
  key: b.slug,
  name: b.naziv,
  url: `${site.url}/brendovi/${b.slug}/`,
}));

const CONTACT_PROPERTIES = {
  name: { type: "string", description: "Ime osobe koju agent predstavlja." },
  email: { type: "string", description: "Email vlasnika; potvrdni link ide na njega." },
  phone: { type: "string", description: "Telefon za dogovor servisa (preporuceno)." },
  service: { type: "string", enum: SERVICE_KEYS, description: "Uredjaj/usluga (slug) ili 'drugo'." },
  brand: { type: "string", description: "Brend uređaja (opciono)." },
  address: { type: "string", description: "Adresa / opstina u Beogradu (opciono)." },
  message: { type: "string", description: "Opis kvara, obicnim jezikom (>=10 znakova)." },
};

const TOOLS = [
  {
    name: "list_services",
    description: "Lista usluga servisa bele tehnike sa URL-ovima stranica.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "list_brands",
    description: "Lista brendova koje servisiramo sa URL-ovima stranica.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "submit_service_request",
    description:
      "Posalji zahtev za servis u ime vlasnika. Potvrdni mejl ide vlasniku; NovaTeh Servis ga prima tek posle potvrde (double opt-in). Nikad ne trazi lozinke ni placanje.",
    inputSchema: {
      type: "object",
      required: ["name", "email", "service", "message"],
      properties: CONTACT_PROPERTIES,
      additionalProperties: false,
    },
  },
];

type RpcId = string | number | null;

function rpcResult(id: RpcId, result: unknown) {
  return NextResponse.json({ jsonrpc: "2.0", id, result }, { headers: CORS });
}

function rpcError(id: RpcId, code: number, message: string, status = 200) {
  return NextResponse.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers: CORS });
}

function toolText(id: RpcId, text: string, isError = false) {
  return rpcResult(id, { content: [{ type: "text", text }], isError });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function GET() {
  return rpcError(null, -32000, "This MCP endpoint is POST-only (stateless JSON-RPC over HTTP).", 405);
}

export async function POST(req: NextRequest) {
  let msg: { id?: RpcId; method?: string; params?: Record<string, unknown> };
  try {
    msg = await req.json();
  } catch {
    return rpcError(null, -32700, "Parse error");
  }

  const id = (msg.id ?? null) as RpcId;
  const method = msg.method;
  const params = msg.params ?? {};
  const clientIp = req.headers.get("cf-connecting-ip") ?? undefined;

  if (typeof method !== "string") return rpcError(id, -32600, "Invalid Request");
  if (method.startsWith("notifications/")) return new NextResponse(null, { status: 202, headers: CORS });

  switch (method) {
    case "initialize":
      return rpcResult(id, {
        protocolVersion: (params.protocolVersion as string) ?? PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: { name: "novatehservis", version: "1.0.0" },
        instructions:
          "Alati za pregled usluga i brendova servisa bele tehnike, i za slanje zahteva za servis u ime vlasnika preko double opt-in potvrde.",
      });
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, { tools: TOOLS });
    case "tools/call":
      return handleToolCall(id, params, clientIp);
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

async function handleToolCall(id: RpcId, params: Record<string, unknown>, clientIp?: string) {
  const name = params.name as string;
  const args = (params.arguments as Record<string, unknown>) ?? {};

  if (name === "list_services") return toolText(id, JSON.stringify(SERVICES, null, 2));
  if (name === "list_brands") return toolText(id, JSON.stringify(BRANDS, null, 2));
  if (name === "submit_service_request") {
    const result = await processAgentContact(args, clientIp);
    if (!result.ok) return toolText(id, result.error, true);
    return toolText(id, result.message);
  }
  return rpcError(id, -32602, `Unknown tool: ${name}`);
}
