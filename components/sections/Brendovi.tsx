import Image from "next/image";
import Link from "next/link";
import { brendovi } from "@/lib/content";

// Brendovi se prikazuju na vise mesta (pocetna, o nama). Jedan izvor podataka.
// Umesto teksta prikazujemo logotipe brendova (naziv ostaje kao alt). Logo plocice
// su na beloj podlozi jer brend logotipi trebaju svetlu pozadinu.
export function Brendovi({
  naslov = "Servisiramo sve vodeće brendove",
  tekst = "Od Bosch i Gorenje do Samsung, Miele i LG. Kliknite na brend za detalje ili nas pozovite i recite model uređaja.",
}: {
  naslov?: string;
  tekst?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight">{naslov}</h2>
        <p className="mt-3 text-muted-foreground">{tekst}</p>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {brendovi.map((b) => (
          <Link
            key={b.slug}
            href={`/brendovi/${b.slug}`}
            aria-label={`Servis ${b.naziv}`}
            className="group flex items-center justify-center rounded-xl border border-border bg-white px-6 py-6 transition-colors hover:border-primary"
          >
            <Image
              src={b.logo}
              alt={b.naziv}
              width={150}
              height={44}
              unoptimized
              className="h-8 w-auto"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
