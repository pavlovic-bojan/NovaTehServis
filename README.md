# NovaTeh Servis

Sajt servisa bele tehnike u Beogradu. Next.js 16 (App Router) + TypeScript +
Tailwind CSS v4, MDX blog, Cloudflare Workers (OpenNext). Samo srpski (ekavica).

Konverzioni sajt (primarno klik-poziv) + SEO motor (blog "Saveti i Vodiči") + AI
readiness (llms.txt, OpenAPI, MCP, agent-contact sa double opt-in).

Specifikacija i analiza: `project-doc/`. Pravila rada: `CLAUDE.md`.

## Pokretanje

```bash
npm install
npm run dev          # http://localhost:3000 (prvo generiše blog data)
```

## Skripte

- `npm run dev` - lokalni razvoj.
- `npm run build` - Next build (regeneriše blog data).
- `npm run blog:generate` - generiše `lib/generated/blog-data.ts` iz `content/blog/`.
- `npm run assets:generate` - generiše `public/og-default.png` i `app/apple-icon.png`.
- `npm run lint` - ESLint.
- `npm run preview` - OpenNext build + lokalni Cloudflare preview.
- `npm run deploy` - OpenNext build + deploy na Cloudflare Workers.

## Okruženje

Javne promenljive u `wrangler.toml [vars]` (idu u git): `SITE_URL`, `PRIJAVE_FROM`,
`PRIJAVE_TO`, `AGENT_CONTACT_TO`.

Tajne (Worker secrets, NE u git):

```bash
npx wrangler secret put RESEND_API_KEY        # slanje mejlova (forme + agent-contact)
npx wrangler secret put TURNSTILE_SECRET_KEY  # Turnstile (par za NEXT_PUBLIC_TURNSTILE_SITE_KEY)
npx wrangler secret put AGENT_TOKEN_SECRET    # HMAC potpis za agent-contact double opt-in
```

Lokalno (`.dev.vars` ili `.env.local`) iste vrednosti za test. Bez `RESEND_API_KEY`
forme vraćaju uspeh ali ne šalju mejl (pogodno za dev).

## Struktura

- `app/` - rute (pocetna, usluge, brendovi, zakazivanje, hvala, kontakt, o-nama,
  saveti, zastita-podataka) + API (`zakazivanje`, `geo`, `mcp`, `agent-contact`).
- `components/` - layout, sekcije, forme, UI, blog, brand.
- `lib/` - `site.ts` (poslovni podaci), `content.ts` (usluge/brendovi/zone/faq),
  `schema.ts` (LocalBusiness/Service/FAQ), `seo.ts`, `blog.ts`, agent-* (AI readiness).
- `content/blog/` - MDX članci (Saveti i Vodiči).
- `project-doc/` - BRD, analiza, sažetak.

## AI readiness

- `GET /llms.txt`, `GET /openapi.json`, `GET /.well-known/mcp.json`
- `POST /api/agent-contact` (REST) i `GET /api/agent-contact/confirm` (double opt-in)
- `POST /api/mcp` (MCP, JSON-RPC): `list_services`, `list_brands`, `submit_service_request`
