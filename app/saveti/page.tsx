import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { getAllPosts, clusterLabels, formatDatum } from "@/lib/blog";

export const metadata: Metadata = pageMeta({
  title: "Saveti i Vodiči o beloj tehnici",
  description:
    "Praktični saveti i vodiči o kvarovima, održavanju i popravci bele tehnike. Zašto veš mašina ne centrifugira, frižider ne hladi, kada se isplati popravka a kada nov uređaj.",
  path: "/saveti",
});

export default function SavetiPage() {
  const posts = getAllPosts();
  const [prvi, ...ostali] = posts;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "Saveti i Vodiči", path: "/saveti" },
        ])}
      />
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <Breadcrumbs items={[{ name: "Početna", path: "/" }, { name: "Saveti i Vodiči" }]} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Saveti i Vodiči o beloj tehnici
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Jasni saveti o kvarovima i održavanju kućnih uređaja. Objašnjavamo šta znače simptomi i kada ima smisla popravka, da donesete pravu odluku.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {posts.length === 0 && (
          <p className="rounded-2xl border border-border bg-surface p-10 text-center text-muted-foreground">
            Uskoro objavljujemo prve savete i vodiče. U međuvremenu, slobodno nas pozovite za konkretno pitanje.
          </p>
        )}

        {prvi && (
          <Link
            href={`/saveti/${prvi.slug}`}
            className="group mb-10 block rounded-2xl border border-border bg-surface p-8 transition-colors hover:border-primary"
          >
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              {prvi.cluster && (
                <span className="rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary">
                  {clusterLabels[prvi.cluster] || prvi.cluster}
                </span>
              )}
              <span>{formatDatum(prvi.publishedAt)}</span>
              <span>{prvi.readingMinutes} min čitanja</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight group-hover:text-primary sm:text-3xl">
              {prvi.title}
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">{prvi.description}</p>
          </Link>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ostali.map((p) => (
            <Link
              key={p.slug}
              href={`/saveti/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {p.cluster && (
                  <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-semibold text-primary">
                    {clusterLabels[p.cluster] || p.cluster}
                  </span>
                )}
                <span>{p.readingMinutes} min</span>
              </div>
              <h3 className="mt-3 text-lg font-bold tracking-tight group-hover:text-primary">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
              <span className="mt-4 text-xs text-muted-foreground">{formatDatum(p.publishedAt)}</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaTraka />
    </>
  );
}
