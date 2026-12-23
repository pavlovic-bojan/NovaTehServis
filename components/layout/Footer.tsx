import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { KolaciciDugme } from "@/components/KolaciciDugme";
import { site } from "@/lib/site";
import { usluge } from "@/lib/content";

const stranice = [
  { href: "/usluge", label: "Usluge" },
  { href: "/brendovi", label: "Brendovi" },
  { href: "/saveti", label: "Saveti i Vodiči" },
  { href: "/o-nama", label: "O nama" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/zakazivanje", label: "Zakazivanje" },
  { href: "/zastita-podataka", label: "Zaštita podataka" },
];

function SocialIkona({ vrsta }: { vrsta: "instagram" | "facebook" | "google" }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  if (vrsta === "instagram") {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (vrsta === "facebook") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M14 9h3V5h-3c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1z" />
      </svg>
    );
  }
  return (
    <svg {...common} fill="currentColor">
      <path d="M21.6 12.2c0-.6 0-1.2-.2-1.8H12v3.4h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.1z" />
      <path d="M12 22c2.7 0 5-1 6.6-2.7l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0012 22z" />
      <path d="M6.4 13.7a6 6 0 010-3.4V7.7H3.1a10 10 0 000 8.6l3.3-2.6z" />
      <path d="M12 6.5c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 003.1 7.7l3.3 2.6C7.2 8 9.4 6.5 12 6.5z" />
    </svg>
  );
}

export function Footer() {
  const godina = new Date().getFullYear();
  const socijalne = (
    [
      { vrsta: "facebook", href: site.social.facebook, naziv: "Facebook" },
      { vrsta: "instagram", href: site.social.instagram, naziv: "Instagram" },
      { vrsta: "google", href: site.social.google, naziv: "Google" },
    ] as const
  ).filter((s) => Boolean(s.href));

  return (
    <footer className="mt-24 border-t border-border bg-surface-muted">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Servis bele tehnike u Beogradu. Brza popravka na vašoj adresi, svi vodeći brendovi.
            </p>
            {socijalne.length > 0 && (
              <div className="mt-5 flex items-center gap-2">
                {socijalne.map((s) => (
                  <a
                    key={s.vrsta}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.naziv}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <SocialIkona vrsta={s.vrsta} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Usluge</h3>
            <ul className="mt-4 space-y-2.5">
              {usluge.map((u) => (
                <li key={u.slug}>
                  <Link
                    href={`/usluge/${u.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {u.naziv}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Stranice</h3>
            <ul className="mt-4 space-y-2.5">
              {stranice.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Kontakt</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                {site.address.street}, {site.address.postal} {site.address.city}
              </li>
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-foreground">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
                  {site.email}
                </a>
              </li>
              <li>{site.radnoVreme}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3">
            <span>
              &copy; {godina} {site.legalName}.
            </span>
            <KolaciciDugme />
          </p>
          <p>
            Izrada sajta:{" "}
            <a
              href={site.developer.url}
              target="_blank"
              rel="noopener"
              className="font-medium text-foreground underline underline-offset-2"
            >
              {site.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
