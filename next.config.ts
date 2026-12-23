import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Zadrzavamo URL-ove sa kosom crtom na kraju (/usluge/) radi SEO kontinuiteta i
  // doslednosti kanonskih URL-ova. Stranice su prerenderovane pri buildu, pa
  // indeksirani URL-ovi rade direktno (200), bez redirekcije.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
