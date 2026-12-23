import { posts } from "@/lib/generated/blog-data";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  cluster: string;
  motiv: string[];
  coverImage: string;
  coverAlt: string;
  featured: boolean;
  readingMinutes: number;
  html: string;
};

// Topic klasteri za "Saveti i Vodici" (servis bele tehnike).
export const clusterLabels: Record<string, string> = {
  kvarovi: "Kvarovi i simptomi",
  odrzavanje: "Održavanje i saveti",
  kupovina: "Kupovina i zamena",
  brendovi: "Brendovi",
  vodici: "Praktični vodiči",
};

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDatum(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  const meseci = [
    "januar", "februar", "mart", "april", "maj", "jun",
    "jul", "avgust", "septembar", "oktobar", "novembar", "decembar",
  ];
  const idx = Number(m) - 1;
  if (!meseci[idx]) return iso;
  return `${Number(d)}. ${meseci[idx]} ${y}.`;
}

// Deli HTML clanka na srednjem <h2> da bi se CTA ubacio u sredinu teksta.
// Vraca [ceo html, ""] ako ima manje od dva <h2>.
export function splitHtmlAtMiddle(html: string): [string, string] {
  const pozicije = (tag: string): number[] => {
    const positions: number[] = [];
    const re = new RegExp(`<${tag}`, "gi");
    let m: RegExpExecArray | null;
    while ((m = re.exec(html)) !== null) positions.push(m.index);
    return positions;
  };
  let positions = pozicije("h2");
  if (positions.length < 2) positions = pozicije("h3");
  if (positions.length < 2) return [html, ""];
  const mid = positions[Math.floor(positions.length / 2)];
  return [html.slice(0, mid), html.slice(mid)];
}
