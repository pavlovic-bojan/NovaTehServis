"use client";

import { PRISTANAK_KLJUC, stranica } from "@/lib/kolacici";

// Povlacenje pristanka mora da bude jednako lako kao davanje. Zaseban klijentski
// fajl namerno: futer je serverska komponenta i ostaje to, samo ovo dugme ide na klijent.
export function KolaciciDugme() {
  function ponovoPitaj() {
    try {
      localStorage.removeItem(PRISTANAK_KLJUC);
    } catch {
      // localStorage nedostupan; osvezavanje svejedno ima smisla
    }
    stranica.osvezi();
  }

  return (
    <button type="button" onClick={ponovoPitaj} className="transition-colors hover:text-foreground">
      Kolačići
    </button>
  );
}
