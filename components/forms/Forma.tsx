"use client";

import { useState } from "react";
import { POTVRDA_KLJUC } from "@/lib/prijava";
import { usluge, brendovi } from "@/lib/content";
import { stranica } from "@/lib/kolacici";
import { TurnstileWidget } from "@/components/forms/TurnstileWidget";

// Jedna forma za zakazivanje servisa i kontakt. Salje na /api/zakazivanje, uz
// Cloudflare Turnstile proveru i honeypot. Lead event se okida tek na /hvala, pa se
// tamo preusmerava samo pravi lead. Poziv ostaje primarni CTA; ovo je sekundarni kanal.

type Stanje = "mirno" | "salje" | "uspeh" | "greska";

type FormaProps = {
  tema?: string;
  dugmeTekst?: string;
  uspehInline?: boolean;
  uspehNaslov?: string;
  uspehTekst?: string;
};

export function Forma({
  tema = "Zakazivanje servisa",
  dugmeTekst = "Pošaljite zahtev",
  uspehInline = false,
  uspehNaslov = "Hvala na poruci.",
  uspehTekst = "Javićemo se u najkraćem roku.",
}: FormaProps) {
  const [stanje, setStanje] = useState<Stanje>("mirno");
  const [tokenGreska, setTokenGreska] = useState(false);

  async function posalji(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot: pravi korisnik ga ne popunjava. Ako je popunjen, cutke "uspemo".
    if (data.vebsajt) {
      if (uspehInline) setStanje("uspeh");
      else stranica.idiNa("/hvala/");
      return;
    }

    const token = String(data["cf-turnstile-response"] || "");
    if (!token) {
      setTokenGreska(true);
      return;
    }
    setTokenGreska(false);

    setStanje("salje");
    try {
      const res = await fetch("/api/zakazivanje/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, tema, turnstileToken: token }),
      });
      if (!res.ok) throw new Error("Neuspeh");
      if (uspehInline) {
        setStanje("uspeh");
        return;
      }
      try {
        sessionStorage.setItem(POTVRDA_KLJUC, "1");
      } catch {
        // sessionStorage nedostupan, ignorisi
      }
      stranica.idiNa("/hvala/");
    } catch {
      setStanje("greska");
    }
  }

  if (stanje === "uspeh") {
    return (
      <div role="status" className="rounded-2xl border border-primary bg-surface p-8 text-center">
        <p className="text-lg font-semibold text-foreground">{uspehNaslov}</p>
        <p className="mt-2 text-muted-foreground">{uspehTekst}</p>
      </div>
    );
  }

  return (
    <form onSubmit={posalji} className="space-y-5">
      {/* Honeypot (skriven od korisnika, dostupan botovima) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="vebsajt">Ne popunjavati</label>
        <input id="vebsajt" name="vebsajt" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Polje label="Ime i prezime" name="ime" required autoComplete="name" />
        <Polje label="Telefon" name="telefon" type="tel" required autoComplete="tel" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Oznaka htmlFor="uredjaj">Uređaj</Oznaka>
          <select
            id="uredjaj"
            name="uredjaj"
            defaultValue=""
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <option value="">Nisam siguran / drugo</option>
            {usluge.map((u) => (
              <option key={u.slug} value={u.naziv}>
                {u.naziv}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Oznaka htmlFor="brend">Brend</Oznaka>
          <select
            id="brend"
            name="brend"
            defaultValue=""
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <option value="">Nepoznat / drugo</option>
            {brendovi.map((b) => (
              <option key={b.slug} value={b.naziv}>
                {b.naziv}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Polje label="Adresa (opština / kvart)" name="adresa" required autoComplete="street-address" />
        <Polje label="Email (opciono)" name="email" type="email" autoComplete="email" />
      </div>

      <div>
        <Oznaka htmlFor="opis">Opis kvara</Oznaka>
        <textarea
          id="opis"
          name="opis"
          rows={4}
          placeholder="npr. veš mašina ne centrifugira, frižider ne hladi, rerna ne greje..."
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
      </div>

      <div>
        <TurnstileWidget />
        {tokenGreska && (
          <p role="alert" className="mt-2 text-sm text-primary">
            Potvrdite da niste robot pre slanja.
          </p>
        )}
      </div>

      {stanje === "greska" && (
        <p role="alert" className="text-sm text-primary">
          Slanje nije uspelo. Pokušajte ponovo ili nas pozovite telefonom.
        </p>
      )}

      <button
        type="submit"
        disabled={stanje === "salje"}
        className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-600 disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
      >
        {stanje === "salje" ? "Šaljemo..." : dugmeTekst}
      </button>

      <p className="text-xs text-muted-foreground">
        Slanjem pristajete da vas kontaktiramo povodom zahteva. Podatke koristimo samo za dogovor termina. Vidi{" "}
        <a href="/zastita-podataka" className="underline underline-offset-2">
          zaštitu podataka
        </a>
        .
      </p>
    </form>
  );
}

function Oznaka({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-foreground">
      {children}
    </label>
  );
}

function Polje({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <Oznaka htmlFor={name}>
        {label}
        {required && <span className="text-primary"> *</span>}
      </Oznaka>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      />
    </div>
  );
}
