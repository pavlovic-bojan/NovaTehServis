import Link from "next/link";
import { UslugaIkona } from "@/components/ui/UslugaIkona";
import type { Usluga } from "@/lib/content";

export function UslugaKartica({ usluga }: { usluga: Usluga }) {
  return (
    <Link
      href={`/usluge/${usluga.slug}`}
      className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary"
    >
      <UslugaIkona vrsta={usluga.ikonica} className="h-9 w-9 text-primary" />
      <h3 className="mt-5 text-lg font-semibold text-foreground">{usluga.naziv}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{usluga.kratko}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
        Saznajte više
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
