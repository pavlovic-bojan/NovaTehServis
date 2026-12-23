import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { organizationSchema, breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Forma } from "@/components/forms/Forma";
import { Zone } from "@/components/sections/Zone";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Kontakt",
  description: `Kontaktirajte NovaTeh Servis: ${site.phoneDisplay}, ${site.email}. Servis bele tehnike u Beogradu (${site.address.street}), izlazak na adresu.`,
  path: "/kontakt",
});

const stavke = [
  { oznaka: "Telefon", vrednost: site.phoneDisplay, href: site.phoneHref },
  { oznaka: "Email", vrednost: site.email, href: `mailto:${site.email}` },
  {
    oznaka: "Adresa",
    vrednost: `${site.address.street}, ${site.address.postal} ${site.address.city}`,
  },
  { oznaka: "Radno vreme", vrednost: site.radnoVreme },
];

export default function KontaktPage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ])}
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <Breadcrumbs items={[{ name: "Početna", path: "/" }, { name: "Kontakt" }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Kontakt i zakazivanje servisa</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Najbrže je da nas pozovete i opišete kvar. Možete i da pošaljete zahtev kroz formu ili nam pišete na WhatsApp/Viber.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <dl className="space-y-5">
              {stavke.map((s) => (
                <div key={s.oznaka}>
                  <dt className="text-sm font-medium text-muted-foreground">{s.oznaka}</dt>
                  <dd className="mt-1 text-lg text-foreground">
                    {s.href ? (
                      <a href={s.href} className="transition-colors hover:text-primary">
                        {s.vrednost}
                      </a>
                    ) : (
                      s.vrednost
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.phoneHref} size="lg">
                Pozovite {site.phoneDisplay}
              </ButtonLink>
              <ButtonLink href={site.whatsappHref} variant="secondary" size="lg">
                WhatsApp
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface-muted p-8">
            <h2 className="text-lg font-semibold text-foreground">{site.name}</h2>
            <p className="mt-3 text-muted-foreground">
              Servis bele tehnike u Beogradu. Izlazimo na vašu adresu, servisiramo sve vodeće brendove, dajemo garanciju na popravku.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight">Pošaljite zahtev za servis</h2>
          <p className="mt-2 text-muted-foreground">
            Opišite uređaj i kvar, pa se javimo da dogovorimo termin izlaska.
          </p>
          <div className="mt-6">
            <Forma tema="Kontakt" />
          </div>
        </div>
      </section>

      <Zone />
    </>
  );
}
