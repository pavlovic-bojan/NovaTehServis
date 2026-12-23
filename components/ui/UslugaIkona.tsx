import type { Usluga } from "@/lib/content";

type Vrsta = Usluga["ikonica"];

// Jednostavne linijske ikone po usluzi (uredjaju). Nose akcenat (currentColor se
// postavlja spolja).
export function UslugaIkona({ vrsta, className }: { vrsta: Vrsta; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (vrsta) {
    case "ves": // ves masina (bubanj)
      return (
        <svg {...common}>
          <rect x="4" y="2.5" width="16" height="19" rx="2" />
          <circle cx="12" cy="13" r="5" />
          <circle cx="12" cy="13" r="2" />
          <path d="M7 6h.01M10 6h.01" />
        </svg>
      );
    case "frizider": // frizider sa dvoja vrata
      return (
        <svg {...common}>
          <rect x="6" y="2.5" width="12" height="19" rx="2" />
          <path d="M6 10h12" />
          <path d="M9 5.5v2.5M9 12.5v3" />
        </svg>
      );
    case "sudo": // sudo masina (tanjiri)
      return (
        <svg {...common}>
          <rect x="4" y="2.5" width="16" height="19" rx="2" />
          <path d="M4 7h16" />
          <path d="M7 5h.01M10 5h.01" />
          <circle cx="12" cy="14" r="4" />
        </svg>
      );
    case "sporet": // sporet sa pecnicom i ringlama
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M4 9h16" />
          <circle cx="8" cy="6" r="1" />
          <circle cx="12" cy="6" r="1" />
          <rect x="7" y="12" width="10" height="6" rx="1" />
        </svg>
      );
    case "susara": // susilica (bubanj sa talasom)
      return (
        <svg {...common}>
          <rect x="4" y="2.5" width="16" height="19" rx="2" />
          <circle cx="12" cy="13" r="5" />
          <path d="M9.5 13c1-1 2-1 2.5 0s1.5 1 2.5 0" />
          <path d="M7 6h.01M10 6h.01" />
        </svg>
      );
    case "ugradna": // ugradna tehnika (aspirator / ploca)
      return (
        <svg {...common}>
          <path d="M3 5h18v4a4 4 0 01-4 4H7a4 4 0 01-4-4V5z" />
          <path d="M3 5l3-2h12l3 2" />
          <rect x="6" y="17" width="12" height="4" rx="1" />
          <path d="M9 19h.01M15 19h.01" />
        </svg>
      );
  }
}
