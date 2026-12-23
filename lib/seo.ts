import type { Metadata } from "next";
import { site } from "@/lib/site";

type OgType = "website" | "article";

// Sajt koristi trailingSlash: true (vidi next.config.ts). Canonical, OG i schema
// URL-ovi moraju imati kosu crtu na kraju da se poklope sa posluzenim URL-om.
export function saKosomCrtom(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

// Dosledna metadata za svaku stranicu: canonical + OpenGraph + Twitter.
// Koristiti na SVAKOJ stranici da SEO bude 100%.
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  // Staticka slika iz public/, NE generisana ruta. `next/og` (ImageResponse) ucitava
  // wasm u runtime-u, sto na Cloudflare Workers zna da obori sajt. Slika je ionako
  // staticna za ceo sajt, pa se servira gotova.
  image = "/og-default.png",
  publishedTime,
  modifiedTime,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: OgType;
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}): Metadata {
  const imageUrl = image.startsWith("http") ? image : `${site.url}${image}`;
  const putanja = saKosomCrtom(path);
  return {
    title,
    description,
    alternates: { canonical: putanja },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type,
      url: `${site.url}${putanja}`,
      siteName: site.name,
      locale: "sr_RS",
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
