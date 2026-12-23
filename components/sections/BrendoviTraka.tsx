"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { brendovi } from "@/lib/content";

const SPEED = 0.5; // px po frejmu
const NUDGE = 320; // px po kliku na strelicu

// Jedna traka logotipa brendova koja klizi ulevo bez prekida. Lista se renderuje
// dvaput, a pozicija se obmota tacno za sirinu jedne kopije, pa je petlja bešavna.
export function BrendoviTraka() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const offsetRef = useRef(0);
  const halfRef = useRef(0); // sirina jedne kopije, merena sa žive trake
  const nudgeRef = useRef(0); // preostalih px rucnog pomeranja, ublazava se kroz frejmove
  const items = [...brendovi, ...brendovi];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfRef.current = track.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    let raf = 0;
    const step = () => {
      const half = halfRef.current;
      let off = offsetRef.current;

      if (nudgeRef.current !== 0) {
        const move = Math.abs(nudgeRef.current) < 1 ? nudgeRef.current : nudgeRef.current * 0.12;
        off += move;
        nudgeRef.current -= move;
        if (Math.abs(nudgeRef.current) < 1) nudgeRef.current = 0;
      } else if (!pausedRef.current) {
        off += SPEED;
      }

      if (half > 0) off = ((off % half) + half) % half;
      offsetRef.current = off;
      track.style.transform = `translate3d(${-off}px, 0, 0)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const nudge = (dir: 1 | -1) => {
    nudgeRef.current += dir * NUDGE;
  };

  return (
    <div
      className="group relative overflow-hidden"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      <div ref={trackRef} className="flex w-max gap-3 will-change-transform">
        {items.map((b, i) => (
          <Link
            key={`${b.slug}-${i}`}
            href={`/brendovi/${b.slug}`}
            aria-label={`Servis ${b.naziv}`}
            aria-hidden={i >= brendovi.length}
            tabIndex={i >= brendovi.length ? -1 : undefined}
            className="flex h-24 w-40 shrink-0 items-center justify-center rounded-xl border border-border bg-white px-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <Image
              src={b.logo}
              alt={b.naziv}
              width={160}
              height={48}
              unoptimized
              className="max-h-9 w-auto object-contain"
            />
          </Link>
        ))}
      </div>

      {/* Fade ivice */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />

      {/* Strelice (na hover) */}
      <button
        type="button"
        aria-label="Prethodni"
        onClick={() => nudge(-1)}
        className="absolute left-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Sledeći"
        onClick={() => nudge(1)}
        className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
