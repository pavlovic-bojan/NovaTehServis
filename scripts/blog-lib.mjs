// Deljene ciste funkcije za blog build. Izdvojeno radi testabilnosti.

// Procena vremena citanja u minutima (200 reci po minutu, minimum 1).
export function readingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Slug clanka: iz frontmattera ako postoji, inace iz imena fajla.
export function slugIzFajla(fileName, data = {}) {
  return data.slug || fileName.replace(/\.mdx?$/, "");
}

// Da li je fajl u content/blog clanak (a ne npr. zaostali .txt ili folder).
export function jeClanak(fileName) {
  return fileName.endsWith(".md") || fileName.endsWith(".mdx");
}
