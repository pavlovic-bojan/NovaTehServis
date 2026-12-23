import { zone } from "@/lib/content";

// Lokalni signali: beogradske opstine/kvartovi koje pokrivamo. Pomaze lokalnom SEO
// i korisniku da odmah vidi da izlazimo kod njega.
export function Zone() {
  return (
    <section className="border-y border-border bg-surface-muted">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Izlazimo po celom Beogradu</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Dolazimo na vašu adresu u svim beogradskim opštinama i kvartovima. Ako vaš kvart nije na listi, svejedno nas pozovite.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {zone.map((z) => (
            <li
              key={z}
              className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-foreground"
            >
              {z}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
