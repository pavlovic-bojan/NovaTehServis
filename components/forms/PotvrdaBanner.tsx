"use client";

import { useEffect, useState } from "react";
import { POTVRDA_KLJUC } from "@/lib/prijava";

// Prikazuje potvrdu na /zakazivanje SAMO ako je forma stvarno poslata (trag u
// sessionStorage). Sluzi za slucaj kad je kolacic blokiran, pa middleware vrati
// /hvala na /zakazivanje?potvrda=1. Ukucan URL sa ?potvrda=1 ne dobija nista.
export function PotvrdaBanner() {
  const [prikazi, setPrikazi] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(POTVRDA_KLJUC)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPrikazi(true);
        sessionStorage.removeItem(POTVRDA_KLJUC);
      }
    } catch {
      // sessionStorage nedostupan, ignorisi
    }
  }, []);

  if (!prikazi) return null;

  return (
    <div
      role="status"
      className="mb-8 rounded-xl border border-primary bg-surface p-5 text-foreground"
    >
      <p className="font-semibold">Zahtev je poslat.</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Hvala, javićemo vam se u najkraćem roku radi dogovora termina.
      </p>
    </div>
  );
}
