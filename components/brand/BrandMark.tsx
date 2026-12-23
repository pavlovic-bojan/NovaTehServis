"use client";

import { useId } from "react";

// NovaTeh znak: zaobljeni "badge" sa navy -> plava gradijentom (brend boje) i belim
// kljucem (servis bele tehnike). Vektorski i ostar na svakoj velicini, isti u dark i
// light rezimu. Koristi se u headeru/footeru (Logo), a isti motiv je i u favicon-u
// (app/icon.svg) i generisanim assetima (scripts/generate-assets.mjs).
export function BrandMark({ className }: { className?: string }) {
  const gid = `ntm-${useId().replace(/[:]/g, "")}`;
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1b3a5e" />
          <stop offset="0.55" stopColor="#1d4ed8" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gid})`} />
      <g
        transform="translate(8 8)"
        stroke="#ffffff"
        strokeWidth="2.1"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </g>
    </svg>
  );
}
