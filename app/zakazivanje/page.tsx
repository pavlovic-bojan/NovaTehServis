import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Forma } from "@/components/forms/Forma";
import { PotvrdaBanner } from "@/components/forms/PotvrdaBanner";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Zakazivanje servisa bele tehnike",
  description:
    "Zakažite servis bele tehnike u Beogradu. Opišite uređaj i kvar, dogovorimo termin i izlazak majstora na vašu adresu. Najbrže je da nas pozovete.",
  path: "/zakazivanje",
});

const prednosti = [
  "Izlazak majstora na vašu adresu, po celom Beogradu",
  "Svi vodeći brendovi bele tehnike",
  "Dijagnostika i jasan dogovor pre popravke",
  "Garancija na rad i ugrađene delove",
];

export default async function ZakazivanjePage({
  searchParams,
}: {
  searchParams: Promise<{ potvrda?: string }>;
}) {
  const sp = await searchParams;

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Zakazivanje servisa
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Zakažite izlazak majstora
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Popunite zahtev ili nas jednostavno pozovite. Dogovorimo termin koji vama odgovara, izađemo na adresu i popravimo uređaj.
          </p>

          <ul className="mt-8 space-y-3">
            {prednosti.map((p) => (
              <li key={p} className="flex items-start gap-3 text-foreground">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-border bg-surface-muted p-5">
            <p className="text-sm text-muted-foreground">Kvar je hitan? Najbrže telefonom:</p>
            <a
              href={site.phoneHref}
              className="mt-1 inline-block font-mono text-xl font-semibold text-foreground transition-colors hover:text-primary"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          {sp.potvrda && <PotvrdaBanner />}
          <Forma />
        </div>
      </div>
    </section>
  );
}
