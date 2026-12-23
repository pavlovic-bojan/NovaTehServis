import type { Faq as FaqStavka } from "@/lib/content";

// Pristupacan FAQ bez JS-a: native <details>/<summary>. FAQPage schema se dodaje
// posebno (JsonLd), nezavisno od ovog prikaza.
export function Faq({
  stavke,
  naslov = "Česta pitanja",
}: {
  stavke: FaqStavka[];
  naslov?: string;
}) {
  if (stavke.length === 0) return null;
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{naslov}</h2>
      <div className="mt-8 divide-y divide-border border-y border-border">
        {stavke.map((s) => (
          <details key={s.pitanje} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
              {s.pitanje}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="shrink-0 text-muted-foreground transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="mt-3 text-muted-foreground">{s.odgovor}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
