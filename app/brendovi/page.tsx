import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/sections/Faq";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { brendovi, faq } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Brendovi koje servisiramo",
  description:
    "Servis bele tehnike svih vodećih brendova u Beogradu: Bosch, Gorenje, Beko, Samsung, Miele, LG, Candy, Whirlpool, Indesit. Izlazak na adresu.",
  path: "/brendovi",
});

export default function BrendoviPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "Brendovi", path: "/brendovi" },
        ])}
      />
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <Breadcrumbs items={[{ name: "Početna", path: "/" }, { name: "Brendovi" }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Brendovi bele tehnike koje servisiramo
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Servisiramo sve vodeće brendove kućnih uređaja. Izaberite brend ili nas pozovite i recite model.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brendovi.map((b) => (
            <Link
              key={b.slug}
              href={`/brendovi/${b.slug}`}
              aria-label={`Servis ${b.naziv}`}
              className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary"
            >
              <div className="flex h-20 items-center justify-center rounded-xl bg-white px-5">
                <Image
                  src={b.logo}
                  alt={b.naziv}
                  width={150}
                  height={44}
                  unoptimized
                  className="h-8 w-auto"
                />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{b.kratko}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Pogledajte servis
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Faq stavke={faq} />

      <CtaTraka />
    </>
  );
}
