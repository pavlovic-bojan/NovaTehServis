import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Brendovi } from "@/components/sections/Brendovi";
import { Zone } from "@/components/sections/Zone";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { site } from "@/lib/site";
import { statistike, prednosti } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "O nama",
  description:
    "NovaTeh Servis je servis bele tehnike iz Beograda, posluje od 2021. Izlazimo na adresu po celom Beogradu, servisiramo sve vodeće brendove, uz garanciju na popravku.",
  path: "/o-nama",
});

export default function ONamaPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "O nama", path: "/o-nama" },
        ])}
      />

      <section className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <Breadcrumbs items={[{ name: "Početna", path: "/" }, { name: "O nama" }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Servis bele tehnike kome Beograd veruje
        </h1>
        <div className="mt-6 space-y-4 text-lg text-muted-foreground">
          <p>
            NovaTeh Servis je servis bele tehnike iz Beograda koji posluje od 2021. godine. Izlazimo na adresu po celom gradu i popravljamo kućne uređaje svih vodećih brendova.
          </p>
          <p>
            Cilj nam je jednostavan: da vaš uređaj ponovo radi, brzo i pošteno. Prvo dolazimo na dijagnostiku, jasno kažemo šta je kvar i koliko košta popravka, pa tek onda radimo. Na obavljen rad i ugrađene delove dajemo garanciju.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {statistike.map((s) => (
            <div key={s.tekst} className="rounded-2xl border border-border bg-surface p-6">
              <dt className="font-mono text-2xl font-semibold text-foreground sm:text-3xl">
                {s.broj}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{s.tekst}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-border bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">Kako radimo</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {prednosti.map((p) => (
              <div key={p.naslov}>
                <h3 className="flex items-center gap-2 font-semibold text-foreground">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {p.naslov}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Brendovi />

      <Zone />

      <CtaTraka
        naslov="Pokvario vam se uređaj?"
        tekst={`Pozovite ${site.phoneDisplay} ili zakažite online. Dogovorimo izlazak majstora i popravimo uređaj na vašoj adresi.`}
      />
    </>
  );
}
