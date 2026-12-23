import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { UslugaIkona } from "@/components/ui/UslugaIkona";
import { UslugaKartica } from "@/components/ui/UslugaKartica";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/sections/Faq";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { usluge, faq } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return usluge.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const usluga = usluge.find((u) => u.slug === slug);
  if (!usluga) return {};
  return pageMeta({
    title: usluga.naziv,
    description: usluga.opis,
    path: `/usluge/${usluga.slug}`,
  });
}

const koraci = [
  {
    broj: "01",
    naslov: "Poziv i dogovor",
    tekst: "Pozovete nas ili pošaljete zahtev, opišete kvar i dogovorimo termin izlaska.",
  },
  {
    broj: "02",
    naslov: "Izlazak i dijagnostika",
    tekst: "Majstor izlazi na vašu adresu, utvrdi kvar i daje jasan predlog i cenu popravke.",
  },
  {
    broj: "03",
    naslov: "Popravka i garancija",
    tekst: "Popravljamo na licu mesta kad je moguće i dajemo garanciju na rad i delove.",
  },
];

export default async function UslugaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const usluga = usluge.find((u) => u.slug === slug);
  if (!usluga) notFound();

  const ostale = usluge.filter((u) => u.slug !== usluga.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: usluga.naziv,
          description: usluga.opis,
          path: `/usluge/${usluga.slug}`,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "Usluge", path: "/usluge" },
          { name: usluga.naziv, path: `/usluge/${usluga.slug}` },
        ])}
      />
      <JsonLd data={faqSchema} />

      <section className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Početna", path: "/" },
            { name: "Usluge", path: "/usluge" },
            { name: usluga.naziv },
          ]}
        />
        <UslugaIkona vrsta={usluga.ikonica} className="mt-8 h-11 w-11 text-primary" />
        <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
          {usluga.h1 ?? usluga.naziv}
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">{usluga.opis}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Kome je potrebno
            </h2>
            <p className="mt-2 text-foreground">{usluga.zaKoga}</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Šta dobijate
            </h2>
            <p className="mt-2 text-foreground">{usluga.ishod}</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Tipični kvarovi koje rešavamo
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {usluga.kvarovi.map((k) => (
              <li key={k} className="flex items-start gap-2 text-foreground">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {k}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.phoneHref} size="lg">
            Pozovite {site.phoneDisplay}
          </ButtonLink>
          <ButtonLink href="/zakazivanje" variant="secondary" size="lg">
            Zakažite servis online
          </ButtonLink>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Kako teče servis</h2>
        <ol className="mt-8 space-y-6">
          {koraci.map((k) => (
            <li key={k.broj} className="flex gap-4">
              <span className="font-mono text-lg font-semibold text-primary">{k.broj}</span>
              <div>
                <h3 className="font-semibold text-foreground">{k.naslov}</h3>
                <p className="mt-1 text-muted-foreground">{k.tekst}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight">Druge usluge</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ostale.map((u) => (
            <UslugaKartica key={u.slug} usluga={u} />
          ))}
        </div>
      </section>

      <Faq stavke={faq} />

      <CtaTraka />
    </>
  );
}
