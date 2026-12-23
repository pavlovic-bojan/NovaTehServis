import { ButtonLink } from "@/components/ui/Button";
import { UslugaKartica } from "@/components/ui/UslugaKartica";
import { UslugaIkona } from "@/components/ui/UslugaIkona";
import { Brendovi } from "@/components/sections/Brendovi";
import { Zone } from "@/components/sections/Zone";
import { Faq } from "@/components/sections/Faq";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { usluge, prednosti, statistike, faq } from "@/lib/content";

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-glow-mobile pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Servis bele tehnike &middot; Beograd &middot; izlazak na adresu
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
              Pokvario vam se uređaj? Brzo ga popravimo, na vašoj adresi
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Servisiramo veš mašine, frižidere, sudo mašine, šporete i ostalu belu tehniku svih vodećih brendova. Izlazimo po celom Beogradu, dijagnostika i jasan dogovor pre popravke.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.phoneHref} size="lg">
                Pozovite {site.phoneDisplay}
              </ButtonLink>
              <ButtonLink href="/zakazivanje" variant="secondary" size="lg">
                Zakažite servis online
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Brže preko poruke?{" "}
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-2">
                WhatsApp
              </a>{" "}
              ili{" "}
              <a href={site.viberHref} className="font-medium text-foreground underline underline-offset-2">
                Viber
              </a>
              .
            </p>

            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4">
              {statistike.map((s) => (
                <div key={s.tekst}>
                  <dt className="font-mono text-2xl font-semibold text-foreground sm:text-3xl">
                    {s.broj}
                  </dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{s.tekst}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Vizuelni panel: uredjaji koje servisiramo */}
          <div className="relative hidden rounded-3xl border border-border bg-surface p-8 lg:block">
            <div className="grid grid-cols-3 gap-4">
              {usluge.map((u) => (
                <div
                  key={u.slug}
                  className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface-muted p-3 text-center"
                >
                  <UslugaIkona vrsta={u.ikonica} className="h-8 w-8 text-primary" />
                  <span className="text-[11px] font-medium leading-tight text-muted-foreground">
                    {u.naziv.replace("Servis ", "")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Usluge */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight">Šta popravljamo</h2>
          <p className="mt-3 text-muted-foreground">
            Sva bela tehnika na jednom mestu. Izaberite uređaj ili nas pozovite i opišite kvar.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {usluge.map((u) => (
            <UslugaKartica key={u.slug} usluga={u} />
          ))}
        </div>
      </section>

      {/* Zasto nas */}
      <section className="border-y border-border bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">Zašto NovaTeh Servis</h2>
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

      <Faq stavke={faq} />

      <CtaTraka />
    </>
  );
}
