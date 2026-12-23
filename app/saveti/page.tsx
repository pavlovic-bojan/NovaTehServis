import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { PostCard } from "@/components/blog/PostCard";
import { KategorijeChips } from "@/components/blog/KategorijeChips";
import {
  getAllPosts,
  getClusterKeysWithPosts,
  getPostsByCluster,
  clusterLabels,
  clusterKeys,
} from "@/lib/blog";

export const metadata: Metadata = pageMeta({
  title: "Saveti i Vodiči o beloj tehnici",
  description:
    "Praktični saveti i vodiči o kvarovima, održavanju i popravci bele tehnike. Zašto veš mašina ne centrifugira, frižider ne hladi, kada se isplati popravka a kada nov uređaj.",
  path: "/saveti",
});

export default function SavetiPage() {
  const posts = getAllPosts();
  const klasteri = getClusterKeysWithPosts();

  // Grupisanje po klasterima u redosledu taksonomije; clanci sa nepoznatim
  // klasterom padaju u "Ostali saveti" da nijedan ne ispadne iz prikaza.
  const sekcije = klasteri.map((k) => ({ cluster: k, posts: getPostsByCluster(k) }));
  const poznati = new Set(clusterKeys);
  const nekategorisani = posts.filter((p) => !poznati.has(p.cluster));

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
        {klasteri.length > 0 && (
          <div className="mt-8">
            <KategorijeChips klasteri={klasteri} />
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {posts.length === 0 && (
          <p className="rounded-2xl border border-border bg-surface p-10 text-center text-muted-foreground">
            Uskoro objavljujemo prve savete i vodiče. U međuvremenu, slobodno nas pozovite za konkretno pitanje.
          </p>
        )}

        <div className="flex flex-col gap-14">
          {sekcije.map(({ cluster, posts: clanci }) => (
            <section key={cluster} id={cluster} className="scroll-mt-24">
              <h2 className="mb-6 border-b border-border pb-3">
                <Link
                  href={`/saveti/${cluster}`}
                  className="group inline-flex items-center gap-2 text-2xl font-bold tracking-tight transition-colors hover:text-primary"
                >
                  {clusterLabels[cluster] || cluster}
                  <span aria-hidden className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary">
                    &rarr;
                  </span>
                </Link>
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {clanci.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </section>
          ))}

          {nekategorisani.length > 0 && (
            <section>
              <h2 className="mb-6 border-b border-border pb-3 text-2xl font-bold tracking-tight">
                Ostali saveti
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {nekategorisani.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>

      <CtaTraka />
    </>
  );
}
