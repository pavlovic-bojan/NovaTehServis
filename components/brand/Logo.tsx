import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { BrandMark } from "./BrandMark";

// Lockup: znak (BrandMark) + wordmark "NovaTeh" ("Teh" u brend plavoj). Znak se menja
// na jednom mestu (BrandMark); ovde je samo raspored.
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={site.name}
      className={cn(
        "inline-flex items-center gap-2.5 text-xl font-bold leading-none tracking-tight text-foreground",
        className,
      )}
    >
      <BrandMark className="h-8 w-8" />
      <span>
        Nova<span className="text-primary">Teh</span>
      </span>
    </Link>
  );
}
