import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { saKosomCrtom } from "@/lib/seo";
import { usluge, brendovi } from "@/lib/content";
import { getAllPosts, getClusterKeysWithPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticne: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1 },
    { path: "/usluge", priority: 0.9 },
    { path: "/brendovi", priority: 0.9 },
    { path: "/zakazivanje", priority: 0.9 },
    { path: "/o-nama", priority: 0.7 },
    { path: "/kontakt", priority: 0.7 },
    { path: "/saveti", priority: 0.8 },
    { path: "/zastita-podataka", priority: 0.3 },
  ];

  const unosi: MetadataRoute.Sitemap = staticne.map((s) => ({
    url: `${site.url}${saKosomCrtom(s.path)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: s.priority,
  }));

  for (const u of usluge) {
    unosi.push({
      url: `${site.url}${saKosomCrtom(`/usluge/${u.slug}`)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const b of brendovi) {
    unosi.push({
      url: `${site.url}${saKosomCrtom(`/brendovi/${b.slug}`)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const k of getClusterKeysWithPosts()) {
    unosi.push({
      url: `${site.url}${saKosomCrtom(`/saveti/${k}`)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  for (const p of getAllPosts()) {
    unosi.push({
      url: `${site.url}${saKosomCrtom(`/saveti/${p.slug}`)}`,
      lastModified: p.updatedAt || p.publishedAt || now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return unosi;
}
