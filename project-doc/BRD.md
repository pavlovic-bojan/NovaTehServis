# BRD - NovaTeh Servis | Servis bele tehnike (sajt + SEO motor + AI readiness)

**Business Requirements Document**
Verzija: 1.0
Datum: 23.12.2026.
Vlasnik dokumenta: Bojan Pavlovic
Projekat: novatehservis (Next.js sajt + blog/SEO motor + AI readiness)

Izvori: `project-doc/analiza.html` i `project-doc/ANALIZA-SAZETAK.md`.
Referentni projekti: `../geotarget` (arhitektura, samo `sr`, lokalni servis + blog)
i `../webcodeteam` (AI readiness: `llms.txt`, OpenAPI, MCP, agent-contact).

---

## 1. Rezime

NovaTeh Servis je registrovan servis bele tehnike u Beogradu (od 12/2021, ocena 5,0,
2.600+ pratilaca na Facebook-u). Stari sajt je na Google Sites platformi i tehnicki je
slab; lokalna beogradska vidljivost je gotovo nepostojeca. Cilj projekta je nov,
server-rendered Next.js sajt koji je istovremeno:

1. **Konverzioni sajt** - brza popravka bele tehnike, jasne usluge i brendovi,
   maksimalna konverzija ka **pozivu** i sekundarno ka formi za zakazivanje servisa.
2. **SEO motor zasnovan na blogu** - saveti i vodici o kvarovima i odrzavanju bele
   tehnike, radi organske vidljivosti i hranjenja AI odgovora.
3. **AI ready** - sajt koji i AI agenti mogu da procitaju i preko koga mogu da
   zakazu/pozovu (llms.txt, OpenAPI, MCP endpoint, agent-contact sa double opt-in),
   po uzoru na webcodeteam.

Gradi se na istom tehnickom temelju i standardima kao geotarget i webcodeteam.

### Potvrdjene odluke (v1.0)

- **Obim i jezik:** sajt je **samo na srpskom** (ekavica), fokus iskljucivo na servis
  bele tehnike. Bez visejezicnosti (bez i18n/next-intl).
- **Cene:** **bez fiksnog cenovnika.** Cena izlaska/popravke zavisi od uredjaja, kvara
  i delova; svuda CTA ka pozivu i besplatnoj proceni, uz jasan disclaimer. (Svesna
  odluka, verna poslovanju servisa.)
- **Primarni CTA = poziv (klik-poziv).** Kvar bele tehnike je hitan, pa je telefonski
  poziv primaran svuda na sajtu, uz WhatsApp/Viber. **Forma za zakazivanje servisa je
  sekundarni lead** (uredjaj, brend, opis kvara, adresa, termin, kontakt) sa potvrdom
  na `/hvala`.
- **Domen:** novi sajt zamenjuje postojeci. `SITE_URL = https://novatehservis.com`.
- **Dizajn:** boje iz brend logoa NovaTeh (do dostave logoa koristi se placeholder
  navy/plava paleta iz analize, izolovana u CSS varijablama radi lake zamene).
- **AI readiness:** obavezan deo (kao webcodeteam) - vidi sekciju 8.

### Kljucni strateski uvid (iz analize)
Firma je nacionalno pronalaziva a lokalno nevidljiva. Nov sajt je temelj (brzina,
schema, sadrzaj, konverzija), ali lokalne beogradske pozive pre svega donosi Google
profil + recenzije + lokalni signali (kvartovi/opstine u sadrzaju). Sajt mora da salje
jake lokalne signale (ispravan `sr`, `LocalBusiness` schema, beogradske zone).

---

## 2. Poslovni ciljevi

| # | Cilj | KPI |
|---|------|-----|
| C1 | Vise beogradskih poziva i zakazivanja | Broj poziva/formi mesecno iz Beograda |
| C2 | Lokalna vidljivost u Beogradu | Top 3 za "servis bele tehnike Beograd" i po kvartovima |
| C3 | Organski saobracaj kroz blog | Organske posete/mesec, rangirane kljucne reci |
| C4 | Kontrolisana AI/LLM vidljivost | Firma tacno prikazana u AI odgovorima iz sopstvenog izvora |
| C5 | Autoritet brenda (E-E-A-T) | Recenzije, reference, brand pretrage |

---

## 3. Pozicioniranje

Za domacinstva i poslovne korisnike u Beogradu kojima se pokvario kucni aparat,
NovaTeh Servis je **brz, pouzdan servis bele tehnike** koji izlazi na adresu po celom
Beogradu, servisira sve vodece brendove i jasno kaze sta je kvar i sta popravka donosi
- bez skrivenih troskova.

### Diferencijatori (USP) koje sajt komunicira
1. **Brzina** - brz izlazak majstora na adresu, poziv u jednom dodiru.
2. **Pokrivenost Beograda** - izlazak po svim beogradskim opstinama i kvartovima.
3. **Svi vodeci brendovi** - Bosch, Gorenje, Beko, Samsung, Miele, LG, Candy,
   Whirlpool, Indesit i drugi.
4. **Poverenje** - ocena 5,0, iskustvo od 2021, garancija na popravku.
5. **Jasnoca** - objasnimo kvar i resenje laiku, bez zargona.

---

## 4. Ciljna publika (persone)

| Persona | Ko | Motiv | Sta trazi |
|---------|-----|-------|-----------|
| **Domacin sa kvarom** | Vlasnik stana/kuce | Aparat stao, treba hitno | Brz poziv, izlazak danas, pokrivaju moj kvart |
| **Vlasnik odredjenog brenda** | Ima Bosch/Gorenje/... | Servis bas za njegov brend | Strana po brendu, iskustvo sa tim brendom |
| **Poslovni korisnik** | Lokal, ugostiteljstvo | Brza popravka, manji zastoj | Brz odziv, racun, pouzdanost |
| **Pretrazivac saveta** | Pre nego pozove | Da li je popravka moguca/isplativa | Blog: zasto aparat ne radi, kada zvati servis |

**Primarni fokus MVP:** domacin sa kvarom u Beogradu (najveci volumen i najjasnija namera).

---

## 5. SEO strategija

### 5.1 Lokalni SEO (najveca poluga)
- Ispravan `sr` jezik, pune meta oznake, `LocalBusiness` schema sa adresom, telefonom,
  radnim vremenom i servisnom zonom (Beograd + opstine).
- Strane/sekcije po beogradskim zonama (Zvezdara, Vracar, Palilula, Mirijevo, Novi
  Beograd, Zemun, Cukarica...) - Faza 2 kao zasebne landing strane.
- Uskladjen NAP svuda (jedna servisna adresa).

### 5.2 Strane po uslugama i brendovima
- Usluge: ves masine, frizideri/zamrzivaci, sudo masine, sporeti/rerne, masine za
  susenje, ugradna tehnika. Svaka sa `Service` schema i FAQ.
- Brendovi: zasebna strana po brendu (hvata "servis [brend] Beograd").

### 5.3 Blog ("Saveti i Vodici", `/saveti`)
- Informativni, long-form clanci o kvarovima i odrzavanju ("zasto ves masina ne
  centrifugira", "frizider ne hladi - uzroci", "kada se isplati popravka a kada nova").
- Rec "blog" se ne koristi na sajtu; sekcija je "Saveti i Vodici".

### 5.4 SEO tehnicki zahtevi (kao geotarget/webcodeteam)
- `generateMetadata()` na svakoj stranici (title/description/canonical/OG).
- Schema.org: `LocalBusiness`/`ProfessionalService`, `Service`, `FAQPage`,
  `Article`/`BlogPosting`, `BreadcrumbList`.
- Sitemap i robots automatski; robots eksplicitno dozvoljava AI crawlere.
- Interno linkovanje: blog -> usluga/brend -> poziv/zakazivanje.
- Bez em dash; brz Core Web Vitals (static gde god moguce).

---

## 6. Struktura sajta (sitemap)

```
/                           Pocetna (hero + klik-poziv, usluge, brendovi, zasto mi, zone, FAQ, CTA)
/usluge                     Pregled usluga
  /usluge/[slug]            Servis ves masina, frizidera, sudo masina, sporeta, susara...
/brendovi                   Pregled brendova
  /brendovi/[slug]          Servis Bosch, Gorenje, Beko, Samsung, Miele, LG, Candy, Whirlpool, Indesit
/zakazivanje                Forma za zakazivanje servisa (sekundarni lead) -> /hvala
/hvala                      Potvrda (konverziona strana, zasticena middleware-om)
/kontakt                    Kontakt + forma + adresa + mapa + radno vreme
/o-nama                     Ko smo, iskustvo, poverenje
/saveti                     "Saveti i Vodici" (blog index)
  /saveti/[slug]            Pojedinacni clanak
/zastita-podataka           Politika privatnosti (GDPR/ZZPL)
```

AI/masinske rute: `/llms.txt`, `/openapi.json`, `/.well-known/mcp.json`,
`/api/agent-contact` (+ `/confirm`), `/api/mcp`, `/robots.txt`, `/sitemap.xml`.

---

## 7. Funkcionalni zahtevi

| # | Funkcija | Prioritet |
|---|----------|-----------|
| F1 | Klik-poziv primaran svuda (tel:) + WhatsApp/Viber | **Must** |
| F2 | Forma za zakazivanje servisa (bez logovanja) -> `/hvala` | **Must** |
| F3 | Stranice usluga sa Service schema i FAQ | **Must** |
| F4 | Stranice brendova | **Must** |
| F5 | `LocalBusiness` schema + lokalni signali (Beograd/zone) | **Must** |
| F6 | Blog sistem (MDX, build-time) "Saveti i Vodici" | **Must** |
| F7 | FAQ sekcije sa FAQPage schema | Must |
| F8 | Dark/light tema | Should |
| F9 | Kontakt + mapa + radno vreme | Must |
| F10 | AI readiness (llms.txt, OpenAPI, MCP, agent-contact) | **Must** |
| F11 | Recenzije/drustveni dokaz (po potvrdi klijenta) | Should |
| F12 | Lokalne landing strane po kvartovima | Could (Faza 2) |

---

## 8. AI readiness (po uzoru na webcodeteam)

Cilj: sajt koji AI agenti mogu pouzdano da procitaju i preko koga mogu da **zakazu
servis / zatraze poziv** u ime korisnika, bez CAPTCHA, uz **double opt-in** (nista ne
stize timu dok vlasnik ne potvrdi mejlom).

- `public/llms.txt` - pregled firme, usluga, brendova, kontakta i uputstvo za agente.
- `public/openapi.json` - opis `/api/agent-contact` (zahtev za servis/poziv).
- `public/.well-known/mcp.json` - discovery manifest.
- `app/api/mcp/route.ts` - minimalni MCP server (Streamable HTTP, JSON-RPC), alati:
  `list_services`, `list_brands`, `submit_service_request`.
- `app/api/agent-contact/route.ts` + `/confirm` - REST vrata sa double opt-in.
- `app/robots.ts` - eksplicitno dozvoljava AI/answer-engine crawlere.
- Nikad se ne traze kredencijali ni placanje; lead se isporucuje tek po potvrdi vlasnika.

---

## 9. Tehnicki stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui obrazac.
- MDX blog, build-time generisanje (`scripts/generate-blog-data.mjs`), jednojezicno.
- Forme: Resend za mejl, Cloudflare Turnstile protiv spama.
- Hosting/deploy: Cloudflare Workers preko OpenNext (`npm run deploy`).
- Cloudflare napomene: bez `fs` u runtime-u; blog se generise pri buildu; bez
  `runtime = 'edge'` na OG rutama (OG slika je staticka).

---

## 10. Konverzija i lead generacija

- **Primarni CTA:** "Pozovite odmah" (`tel:`), veliko dugme iznad preloma i u headeru.
- **Sekundarni:** WhatsApp/Viber i forma za zakazivanje servisa -> `/hvala`.
- **In-content CTA** u clancima: ka odgovarajucoj usluzi/brendu i ka pozivu.
- **Bez cena:** disclaimer da cena zavisi od uredjaja/kvara/delova vodi ka pozivu/proceni.
- **Drustveni dokaz:** ocena 5,0, iskustvo, brendovi, (kasnije) recenzije.

---

## 11. Roadmap

- **Faza 1 - Temelj (MVP, ovaj projekat):** postavljanje projekta, pocetna, usluge,
  brendovi, zakazivanje/kontakt, blog sistem, SEO/schema, sitemap/robots, AI readiness,
  politika privatnosti, deploy setup.
- **Faza 2 - Sadrzaj i lokal:** blog po planu, landing strane po beogradskim kvartovima,
  recenzije, direktorijumi, Search Console.
- **Faza 3 - Skaliranje:** Google/Meta oglasi za Beograd, remarketing, CRM/kalendar.

---

## 12. Otvorena pitanja (za potvrdu sa vlasnikom)

- O1 - Pun pravni naziv (preduzetnik), PIB/maticni broj za schema i pravne strane.
- O2 - Zvanicni email za prijem lead-ova i radno vreme.
- O3 - Jedna konacna servisna adresa (NAP uskladjivanje).
- O4 - Linkovi: Facebook, Google Business, (Instagram/Viber/WhatsApp broj).
- O5 - Tacna lista usluga i brendova koje servisiraju (i koje ne).
- O6 - Garancija na popravku (rok) za copy i FAQ.
- O7 - Logo i brend boje (za konacnu paletu).
- O8 - Recenzije koje smeju javno; backend za zakazivanje (samo mejl ili i CRM/Sheet).

---

*Zivi dokument. Sledeci korak: izrada Faze 1 i potvrda otvorenih pitanja uporedo.*
