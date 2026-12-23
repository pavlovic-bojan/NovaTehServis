import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

const garancije = ["Izlazak po celom Beogradu", "Garancija na popravku", "Bez skrivenih troškova"];

// Jak CTA u SREDINI clanka - konvertuje citaoca dok je tema sveza. Poziv je primaran.
export function InArticleCta() {
  return (
    <aside className="my-12 overflow-hidden rounded-3xl border border-primary/40 bg-primary/5 p-8 sm:p-10">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-2xl font-bold tracking-tight sm:text-3xl">
          Pokvario vam se uređaj?
        </p>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Ne morate da nagađate. Pozovite nas, opišite kvar, pa dogovaramo izlazak majstora na vašu adresu.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={site.phoneHref} size="lg">
            Pozovite {site.phoneDisplay}
          </ButtonLink>
          <ButtonLink href="/zakazivanje" variant="secondary" size="lg">
            Zakažite online
          </ButtonLink>
        </div>

        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {garancije.map((g) => (
            <li key={g} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              {g}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
