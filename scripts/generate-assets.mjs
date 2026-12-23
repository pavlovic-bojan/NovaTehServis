// Generise staticke brend assete iz koda (bez rucnog dizajna):
//   public/og-default.png  (1200x630, deljenje na drustvenim mrezama)
//   app/apple-icon.png     (180x180, iOS touch ikona)
// Favicon je app/icon.svg (Next ga sam koristi). Znak je isti kao BrandMark:
// zaobljeni badge sa navy -> plava gradijentom i belim kljucem (servis).
// Pokretanje: npm run assets:generate
import sharp from "sharp";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const INK = "#0D1826";
const WHITE = "#FFFFFF";
const BLUE = "#2563EB";
const MUTED = "#9AA7BA";
const FONT = "Segoe UI, Arial, Helvetica, sans-serif";

// lucide "wrench" putanja (viewBox 24), isti kljuc kao u BrandMark / app/icon.svg.
const WRENCH =
  "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z";

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${INK}"/>
  <g stroke="${WHITE}" stroke-width="1" opacity="0.06">
    ${Array.from({ length: 24 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="630"/>`).join("")}
    ${Array.from({ length: 13 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="1200" y2="${i * 50}"/>`).join("")}
  </g>
  <g transform="translate(880 150) scale(9)" stroke="${BLUE}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.28">
    <path d="${WRENCH}"/>
  </g>
  <text x="80" y="235" font-family="${FONT}" font-size="26" font-weight="600" letter-spacing="6" fill="${BLUE}">SERVIS BELE TEHNIKE &#183; BEOGRAD</text>
  <text x="76" y="360" font-family="${FONT}" font-size="120" font-weight="700" letter-spacing="-2" fill="${WHITE}">NovaTeh Servis</text>
  <text x="80" y="430" font-family="${FONT}" font-size="38" font-weight="400" fill="${MUTED}">Brza popravka bele tehnike - izlazak na adresu</text>
  <rect x="80" y="476" width="88" height="6" rx="3" fill="${BLUE}"/>
  <text x="80" y="540" font-family="${FONT}" font-size="30" font-weight="600" fill="${WHITE}">novatehservis.com</text>
</svg>`;

const emblemSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 40 40">
  <defs>
    <linearGradient id="nt" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#1b3a5e"/>
      <stop offset="0.55" stop-color="#1d4ed8"/>
      <stop offset="1" stop-color="${BLUE}"/>
    </linearGradient>
  </defs>
  <rect width="40" height="40" rx="11" fill="url(#nt)"/>
  <g transform="translate(8 8)" stroke="${WHITE}" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${WRENCH}"/>
  </g>
</svg>`;

async function main() {
  await sharp(Buffer.from(ogSvg)).png().toFile(join(root, "public", "og-default.png"));
  console.log("public/og-default.png napravljen (1200x630).");

  await sharp(Buffer.from(emblemSvg)).png().toFile(join(root, "app", "apple-icon.png"));
  console.log("app/apple-icon.png napravljen (180x180).");
}

main();
