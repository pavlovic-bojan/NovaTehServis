// Build-time generisanje blog podataka.
// Cita content/blog/*.md(x), parsira frontmatter, kompajlira markdown u HTML, i
// upisuje lib/generated/blog-data.ts. Nikad se ne cita fs u runtime-u (Cloudflare).
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeExternalLinks from "rehype-external-links";
import rehypeStringify from "rehype-stringify";
import { readingTime, slugIzFajla, jeClanak } from "./blog-lib.mjs";

// Markdown u HTML (unified lanac). Odlazni linkovi: nov tab + nofollow/noopener.
const procesor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeExternalLinks, {
    target: "_blank",
    rel: ["nofollow", "noopener", "noreferrer"],
    protocols: ["http", "https"],
  })
  .use(rehypeStringify, { allowDangerousHtml: true });

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "content", "blog");
const outDir = join(root, "lib", "generated");

async function build() {
  if (!existsSync(contentDir)) {
    console.warn("Nema content/blog foldera, generisem praznu listu.");
  }
  const files = existsSync(contentDir) ? readdirSync(contentDir).filter(jeClanak) : [];

  const posts = [];
  for (const file of files) {
    const raw = readFileSync(join(contentDir, file), "utf8");
    const { data, content } = matter(raw);
    const processed = await procesor.process(content);
    posts.push({
      slug: slugIzFajla(file, data),
      title: data.title || "",
      description: data.description || "",
      publishedAt: data.publishedAt || "",
      updatedAt: data.updatedAt || data.publishedAt || "",
      tags: data.tags || [],
      cluster: data.cluster || "",
      motiv: Array.isArray(data.motiv)
        ? data.motiv.map((r) => String(r).trim()).filter(Boolean).slice(0, 3)
        : [],
      coverImage: data.coverImage || "",
      coverAlt: data.coverAlt || "",
      featured: Boolean(data.featured),
      readingMinutes: readingTime(content),
      html: processed.toString(),
    });
  }

  posts.sort((a, b) => {
    if (a.publishedAt !== b.publishedAt) return a.publishedAt < b.publishedAt ? 1 : -1;
    if (a.updatedAt !== b.updatedAt) return a.updatedAt < b.updatedAt ? 1 : -1;
    return 0;
  });

  mkdirSync(outDir, { recursive: true });
  const out =
    "// GENERISANO automatski. Ne menjati rucno. Videti scripts/generate-blog-data.mjs\n" +
    "import type { BlogPost } from '@/lib/blog';\n" +
    `export const posts: BlogPost[] = ${JSON.stringify(posts, null, 2)};\n`;
  writeFileSync(join(outDir, "blog-data.ts"), out, "utf8");
  console.log(`Blog: generisano ${posts.length} postova.`);
}

build();
