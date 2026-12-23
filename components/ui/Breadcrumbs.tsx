import Link from "next/link";

// Vizuelna putanja. Zasebno od breadcrumbSchema (JsonLd), koji ide u <head>.
export function Breadcrumbs({
  items,
}: {
  items: Array<{ name: string; path?: string }>;
}) {
  return (
    <nav aria-label="Putanja" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-1.5">
            {it.path ? (
              <Link href={it.path} className="transition-colors hover:text-foreground">
                {it.name}
              </Link>
            ) : (
              <span className="text-foreground">{it.name}</span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
