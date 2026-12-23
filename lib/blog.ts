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

// Kratak opis kategorije (podnaslov arhive i meta description).
export const clusterDescriptions: Record<string, string> = {
  kvarovi:
    "Šta znače simptomi kvara na beloj tehnici i kada ima smisla popravka - veš mašina, frižider, sudo mašina i ostali uređaji.",
  odrzavanje:
    "Održavanje bele tehnike koje produžava vek uređaja i sprečava česte kvarove.",
  kupovina:
    "Kada se isplati popravka a kada nov uređaj, i kako izabrati pravu belu tehniku.",
  brendovi:
    "Saveti vezani za pojedinačne brendove bele tehnike koje servisiramo.",
  vodici:
    "Praktični vodiči korak po korak za probleme sa belom tehnikom u domu.",
};

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

// Redosled klastera kako se prikazuju (po clusterLabels). Kljucevi klastera su
// REZERVISANI: slug clanka nikada ne sme biti jednak kljucu klastera, jer bi
// arhiva kategorije (/saveti/<klaster>) zasenila clanak.
export const clusterKeys: string[] = Object.keys(clusterLabels);

export function isValidCluster(key: string): boolean {
  return key in clusterLabels;
}

export function getPostsByCluster(cluster: string): BlogPost[] {
  return posts.filter((p) => p.cluster === cluster);
}

// Klaster je "arhiva" samo ako je validan i ima bar jedan clanak.
export function getClusterKeysWithPosts(): string[] {
  return clusterKeys.filter((k) => getPostsByCluster(k).length > 0);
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
