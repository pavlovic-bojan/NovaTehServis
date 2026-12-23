import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/sections/Faq";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { brendovi, usluge, faq } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return brendovi.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brend = brendovi.find((b) => b.slug === slug);
  if (!brend) return {};
  return pageMeta({
    title: `Servis ${brend.naziv} u Beogradu`,
    description: brend.opis,
    path: `/brendovi/${brend.slug}`,
  });
}

export default async function BrendPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brend = brendovi.find((b) => b.slug === slug);
  if (!brend) notFound();

  const naziv = `Servis ${brend.naziv} u Beogradu`;

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: naziv,
          description: brend.opis,
          path: `/brendovi/${brend.slug}`,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "Brendovi", path: "/brendovi" },
          { name: brend.naziv, path: `/brendovi/${brend.slug}` },
        ])}
      />
      <JsonLd data={faqSchema} />

      <section className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Početna", path: "/" },
            { name: "Brendovi", path: "/brendovi" },
            { name: brend.naziv },
          ]}
        />
        <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">{naziv}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{brend.opis}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={site.phoneHref} size="lg">
            Pozovite {site.phoneDisplay}
          </ButtonLink>
          <ButtonLink href="/zakazivanje" variant="secondary" size="lg">
            Zakažite servis online
          </ButtonLink>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Koje {brend.naziv} uređaje servisiramo
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {usluge.map((u) => (
              <li key={u.slug}>
                <Link
                  href={`/usluge/${u.slug}`}
                  className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-primary" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                  {u.naziv}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq stavke={faq} />

      <CtaTraka />
    </>
  );
}
