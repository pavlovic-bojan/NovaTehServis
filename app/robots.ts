import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Lead-gen sajt: eksplicitno dozvoljavamo answer-engine i asistentske crawlere koji
// mogu da nas prikazu korisnicima i njihovim agentima. Imenovanje ih cini namernim;
// wildcard ionako dozvoljava sve ostalo.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  // /hvala je konverziona (noindex), /api nisu stranice.
  const disallow = ["/hvala", "/api/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
