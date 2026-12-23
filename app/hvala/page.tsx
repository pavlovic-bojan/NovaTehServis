import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

// Konverziona stranica: ovde se okida lead (generate_lead) kroz GTM. Dostupna je samo
// posle stvarno poslatog zahteva (middleware + kolacic). noindex: ne sme u rezultate.
export const metadata: Metadata = pageMeta({
  title: "Hvala na zahtevu",
  description: "Primili smo vaš zahtev za servis. Javićemo vam se uskoro.",
  path: "/hvala",
  noindex: true,
});

export default function HvalaPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary text-primary">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </span>
      <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
        Hvala, zahtev je primljen
      </h1>
      <p className="mt-5 text-lg text-muted-foreground">
        Javićemo vam se u najkraćem roku radi dogovora termina i izlaska na adresu. Ako je hitno, slobodno nas pozovite.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={site.phoneHref} size="lg">
          Pozovite {site.phoneDisplay}
        </ButtonLink>
        <ButtonLink href="/" variant="secondary" size="lg">
          Nazad na početnu
        </ButtonLink>
      </div>
    </section>
  );
}
