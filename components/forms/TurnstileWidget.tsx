"use client";

import { useEffect, useRef } from "react";
import { turnstileSiteKey } from "@/lib/turnstile";

// Cloudflare Turnstile widget (glue za third-party skriptu). Token se upisuje u
// skriveni input "cf-turnstile-response" unutar forme, pa ga Forma cita iz FormData
// pri slanju. Fallback je zvanicni TEST site key (uvek prolazi), pa forma radi i pre
// podesavanja pravog kljuca (NEXT_PUBLIC_TURNSTILE_SITE_KEY / TURNSTILE_SECRET_KEY).
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileWidget() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const idRef = useRef<string | null>(null);

  useEffect(() => {
    const postaviToken = (t: string) => {
      inputRef.current!.value = t;
    };

    const renderuj = () => {
      if (!window.turnstile || idRef.current) return;
      idRef.current = window.turnstile.render(boxRef.current!, {
        sitekey: turnstileSiteKey(),
        theme: "auto",
        "response-field": false,
        callback: postaviToken,
        "expired-callback": () => postaviToken(""),
        "error-callback": () => postaviToken(""),
      });
    };

    let skripta = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!skripta) {
      skripta = document.createElement("script");
      skripta.src = SRC;
      skripta.async = true;
      document.head.appendChild(skripta);
    }
    skripta.addEventListener("load", renderuj);
    renderuj();

    return () => skripta.removeEventListener("load", renderuj);
  }, []);

  return (
    <div>
      <div ref={boxRef} />
      <input type="hidden" name="cf-turnstile-response" ref={inputRef} defaultValue="" />
    </div>
  );
}
