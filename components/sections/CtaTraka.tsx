import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

// Konverziona traka: primarni CTA je poziv (kvar je hitan), sekundarni je zakazivanje.
export function CtaTraka({
  naslov = "Pokvario vam se uređaj? Pozovite odmah",
  tekst = "Recite nam koji je uređaj i šta se dešava, a mi dogovaramo izlazak na vašu adresu. Dijagnostika i jasan dogovor pre popravke, bez skrivenih troškova.",
}: {
  naslov?: string;
  tekst?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center sm:px-12">
        <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
          {naslov}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{tekst}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={site.phoneHref} size="lg">
            Pozovite {site.phoneDisplay}
          </ButtonLink>
          <ButtonLink href="/zakazivanje" variant="secondary" size="lg">
            Zakažite servis online
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
