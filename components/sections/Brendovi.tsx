import { BrendoviTraka } from "@/components/sections/BrendoviTraka";

// Brendovi se prikazuju na vise mesta (pocetna, o nama). Jedan izvor podataka.
// Logotipi klize u jednoj liniji (BrendoviTraka); naziv ostaje kao alt.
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
      <div className="mt-10">
        <BrendoviTraka />
      </div>
    </section>
  );
}
