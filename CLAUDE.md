# NovaTeh Servis - Claude Instructions

## Projekat
**NovaTeh Servis** - Next.js sajt servisa bele tehnike u Beogradu. Cilj: najbrži i
najvidljiviji servis bele tehnike na beogradskom tržištu, kroz konverzioni sajt
(primarno klik-poziv) + SEO motor zasnovan na blogu + AI readiness.

Puna specifikacija: `project-doc/BRD.md`. Izvor nalaza: `project-doc/analiza.html` i
`project-doc/ANALIZA-SAZETAK.md`. Uvek se drži odluka iz BRD-a.

Referentni projekti: `../geotarget` (arhitektura, samo `sr`, lokalni servis + blog) i
`../webcodeteam` (AI readiness: llms.txt, OpenAPI, MCP, agent-contact).

Stack: Next.js 16, TypeScript, Tailwind CSS v4, MDX blog (build-time), Cloudflare
Workers (OpenNext). Domen: novatehservis.com (`SITE_URL=https://novatehservis.com`).

## Potvrđene odluke
- **Samo srpski** (ekavica). Bez i18n.
- **Bez fiksnih cena.** Cena zavisi od uređaja, kvara i delova; svuda CTA ka pozivu i
  dijagnostici, uz disclaimer.
- **Primarni CTA = poziv (klik-poziv)**, svuda; forma za zakazivanje servisa je
  sekundarni lead (-> `/hvala`). WhatsApp/Viber kao brzi dodatni kanal.
- **AI readiness obavezan** (kao webcodeteam): `public/llms.txt`,
  `public/openapi.json`, `public/.well-known/mcp.json`, `app/api/mcp` (JSON-RPC),
  `app/api/agent-contact` (+ `/confirm`) sa double opt-in. Nikad kredencijali/plaćanje.

## Ključna pravila
1. **Copy je outcome-first** - rešen kvar/aparat koji radi, ne opis procesa.
2. **Uvek `next/image`** za slike (ne `<img>`).
3. **Svaka stranica** ima `generateMetadata()`/`pageMeta()` sa title/description/canonical/OG.
4. **Dark mode default**, light toggle uvek dostupan.
5. **SR jezik - uvek ekavica.**
6. **Nikad em dash** (`-`) nigde (copy, kod, MDX). Samo obična crtica.
7. **Nema `fs` u runtime-u** (Cloudflare Workers) - blog se generiše pri buildu.
8. **Bez fiksnih cena** - nigde konkretan iznos; sve vodi ka pozivu/proceni.
9. **Sadržaj se menja u `lib/content.ts` i `lib/site.ts`**, ne u komponentama.

## Boje / brend (PLACEHOLDER)
Paleta je placeholder (navy + plava iz audita) i izolovana u CSS varijablama u
`app/globals.css` (skale `--color-ink-*` i `--color-brand-*`). Kad stigne pravi logo
NovaTeh, zameniti te vrednosti bojama iz logoa; menja se na jednom mestu. Takođe
regenerisati assete: `npm run assets:generate` (i zameniti `app/icon.svg`).

## Saveti i Vodiči (blog, radni tok)
Sekcija se zove **"Saveti i Vodiči"** i živi na `/saveti`. Reč "blog" se NE koristi na
sajtu. Folder `content/blog/` je interni naziv.
1. MD/MDX fajl u `content/blog/` (samo srpski). URL postaje `/saveti/<slug>`.
2. Frontmatter: `title, description, slug, publishedAt, updatedAt, tags, cluster, featured`.
   Klasteri: `kvarovi, odrzavanje, kupovina, brendovi, vodici` (vidi `lib/blog.ts`).
3. Cover se automatski generiše iz naslova (`PostCover`).
4. `npm run deploy` regeneriše blog data i deployuje.

## Deploy
- `npm run deploy` (OpenNext build + Cloudflare Workers). NE Cloudflare Pages.
- Secrets (Worker): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `AGENT_TOKEN_SECRET`.
  Javne vars u `wrangler.toml [vars]` (SITE_URL, PRIJAVE_FROM/TO, AGENT_CONTACT_TO).

## Otvorena pitanja (potvrditi sa vlasnikom)
Vidi `project-doc/BRD.md` sekciju 12: pun pravni naziv, email, radno vreme, NAP
(jedna servisna adresa), linkovi (Facebook/Google/Instagram), tačna lista usluga i
brendova, garancija, logo i boje.

## Jezik komunikacije
Odgovaraj na srpskom latiničnom pismu (ekavica).
