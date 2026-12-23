import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { UslugaKartica } from "@/components/ui/UslugaKartica";
import { Faq } from "@/components/sections/Faq";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { usluge, faq } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Usluge servisa bele tehnike",
  description:
    "Servis veš mašina, frižidera i zamrzivača, sudo mašina, šporeta i rerni, mašina za sušenje i ugradne tehnike. Izlazak na adresu po celom Beogradu, svi vodeći brendovi.",
  path: "/usluge",
});

export default function UslugePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "Usluge", path: "/usluge" },
        ])}
      />
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <Breadcrumbs items={[{ name: "Početna", path: "/" }, { name: "Usluge" }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Servis bele tehnike u Beogradu
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Popravljamo sve kućne uređaje na vašoj adresi. Izaberite uređaj ili nas pozovite i opišite kvar, pa dogovaramo brz izlazak majstora.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {usluge.map((u) => (
            <UslugaKartica key={u.slug} usluga={u} />
          ))}
        </div>
      </section>

      <Faq stavke={faq} />

      <CtaTraka />
    </>
  );
}
