import Link from "next/link";
import { clusterLabels } from "@/lib/blog";

function chipClass(aktivan: boolean): string {
  return aktivan
    ? "rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground"
    : "rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary";
}

// Filter po kategorijama Saveta. aktivan = kljuc klastera arhive, ili undefined
// na glavnoj strani (tada je "Sve" aktivno).
export function KategorijeChips({
  klasteri,
  aktivan,
}: {
  klasteri: string[];
  aktivan?: string;
}) {
  return (
    <nav aria-label="Kategorije saveta" className="flex flex-wrap gap-2">
      <Link href="/saveti" className={chipClass(!aktivan)}>
        Sve
      </Link>
      {klasteri.map((k) => (
        <Link key={k} href={`/saveti/${k}`} className={chipClass(aktivan === k)}>
          {clusterLabels[k] || k}
        </Link>
      ))}
    </nav>
  );
}
