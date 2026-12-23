import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PostCover } from "@/components/blog/PostCover";
import { InArticleCta } from "@/components/blog/InArticleCta";
import { PostCard } from "@/components/blog/PostCard";
import { KategorijeChips } from "@/components/blog/KategorijeChips";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { site } from "@/lib/site";
import {
  getAllPosts,
  getPost,
  getPostsByCluster,
  getClusterKeysWithPosts,
  isValidCluster,
  clusterLabels,
  clusterDescriptions,
  formatDatum,
  splitHtmlAtMiddle,
} from "@/lib/blog";

// Segment `slug` sluzi dve vrste stranice: pojedinacni clanak i arhivu
// kategorije (npr. /saveti/kvarovi). Kljucevi klastera su rezervisani: slug
// clanka nikada ne sme biti jednak kljucu klastera. Kategorija ima prednost.
export function generateStaticParams() {
  return [
    ...getAllPosts().map((p) => ({ slug: p.slug })),
    ...getClusterKeysWithPosts().map((k) => ({ slug: k })),
  ];
}

function jeArhiva(slug: string): boolean {
  return isValidCluster(slug) && getPostsByCluster(slug).length > 0;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (jeArhiva(slug)) {
    const labela = clusterLabels[slug] || slug;
    return pageMeta({
      title: `${labela} - Saveti i Vodiči`,
      description: clusterDescriptions[slug] || `Saveti i vodiči: ${labela}.`,
      path: `/saveti/${slug}`,
    });
  }

  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/saveti/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function SavetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (jeArhiva(slug)) {
    const labela = clusterLabels[slug] || slug;
    const clanci = getPostsByCluster(slug);
    const klasteri = getClusterKeysWithPosts();
    return (
      <>
        <JsonLd
          data={breadcrumbSchema([
            { name: "Početna", path: "/" },
            { name: "Saveti i Vodiči", path: "/saveti" },
            { name: labela, path: `/saveti/${slug}` },
          ])}
        />
        <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
          <Link href="/saveti" className="text-sm text-muted-foreground transition-colors hover:text-primary">
            &larr; Nazad na Savete i Vodiče
          </Link>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{labela}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            {clusterDescriptions[slug] || `Saveti i vodiči: ${labela}.`}
          </p>
          <div className="mt-8">
            <KategorijeChips klasteri={klasteri} aktivan={slug} />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clanci.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>

        <CtaTraka />
      </>
    );
  }

  const post = getPost(slug);
  if (!post) notFound();

  const [prviDeo, drugiDeo] = splitHtmlAtMiddle(post.html);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "sr-RS",
    keywords: post.tags.join(", "),
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/saveti/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Početna", path: "/" },
          { name: "Saveti i Vodiči", path: "/saveti" },
          { name: post.title, path: `/saveti/${post.slug}` },
        ])}
      />
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Link href="/saveti" className="text-sm text-muted-foreground transition-colors hover:text-primary">
          &larr; Nazad na Savete i Vodiče
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          {post.cluster && (
            <Link
              href={`/saveti/${post.cluster}`}
              className="rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary transition-colors hover:bg-primary/25"
            >
              {clusterLabels[post.cluster] || post.cluster}
            </Link>
          )}
          <span>{formatDatum(post.publishedAt)}</span>
          <span>{post.readingMinutes} min čitanja</span>
        </div>

        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>

        <div className="mt-8">
          <PostCover title={post.title} cluster={post.cluster} />
        </div>

        <div className="prose-nt mt-10" dangerouslySetInnerHTML={{ __html: prviDeo }} />
        {drugiDeo ? (
          <>
            <InArticleCta />
            <div className="prose-nt" dangerouslySetInnerHTML={{ __html: drugiDeo }} />
          </>
        ) : (
          <InArticleCta />
        )}
      </article>

      <CtaTraka />
    </>
  );
}
