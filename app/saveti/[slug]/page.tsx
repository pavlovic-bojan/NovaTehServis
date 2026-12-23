import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PostCover } from "@/components/blog/PostCover";
import { InArticleCta } from "@/components/blog/InArticleCta";
import { CtaTraka } from "@/components/sections/CtaTraka";
import { site } from "@/lib/site";
import {
  getAllPosts,
  getPost,
  clusterLabels,
  formatDatum,
  splitHtmlAtMiddle,
} from "@/lib/blog";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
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
            <span className="rounded-full bg-primary/15 px-3 py-1 font-semibold text-primary">
              {clusterLabels[post.cluster] || post.cluster}
            </span>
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
