"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PRISTANAK_KLJUC } from "@/lib/kolacici";
import { site } from "@/lib/site";

const STORAGE_KEY = PRISTANAK_KLJUC;
const gtmId = site.gtmId;

let gtmLoaded = false;

// Ucitavanje GTM-a zavisi od drzave posetioca (vidi efekat ispod):
//  - Srbija: ucitava se ODMAH za sve (opt-out) - domace trziste; ko klikne "Odbijam"
//    se postuje od sledeceg ucitavanja.
//  - Van Srbije (npr. dijaspora u EU): tek posle "Prihvatam" (GDPR gating).
//    Nepoznata drzava se tretira kao van Srbije (stroza varijanta).
function loadGtm() {
  if (gtmLoaded || typeof window === "undefined" || !gtmId) return;
  gtmLoaded = true;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  document.head.appendChild(s);
}

async function detektujDrzavu(): Promise<string> {
  try {
    const res = await fetch("/api/geo/", { cache: "no-store" });
    if (res.ok) {
      const json = (await res.json()) as { drzava?: string };
      return (json.drzava || "").toUpperCase();
    }
  } catch {
    // mreza nedostupna; ostaje "" (van Srbije -> stroza varijanta)
  }
  return "";
}

function procitajIzbor(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = procitajIzbor();
    if (stored === "accepted") {
      loadGtm();
      return;
    }
    if (stored === "declined") return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(true);
    detektujDrzavu().then((drzava) => {
      if (drzava === "RS") loadGtm();
    });
  }, []);

  function save(value: "accepted" | "declined") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignorisi
    }
    setVisible(false);
    if (value === "accepted") loadGtm();
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6">
      <div className="mx-auto flex max-w-2xl flex-col items-start gap-4 rounded-2xl border border-border bg-surface p-4 shadow-lg sm:flex-row sm:items-center sm:p-5">
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          Koristimo kolačiće da izmerimo posećenost i poboljšamo sajt. Više u{" "}
          <Link
            href="/zastita-podataka"
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            zaštiti podataka
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => save("declined")}
            className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            Odbijam
          </button>
          <button
            type="button"
            onClick={() => save("accepted")}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-600"
          >
            Prihvatam
          </button>
          <button
            type="button"
            onClick={() => save("declined")}
            aria-label="Zatvori"
            className="ml-1 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
