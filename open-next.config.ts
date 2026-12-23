import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Bez `incrementalCache` OpenNext koristi "dummy" kes: svaki `get` baca gresku, pa
// Worker radi pun SSR render na svaki zahtev. `staticAssetsIncrementalCache` cita
// gotove .cache fajlove pravo iz ASSETS bindinga (build ih kopira u
// .open-next/assets/cdn-cgi/_next_cache), pa ne trazi ni KV, ni R2, ni D1.
// Namenjen je sajtovima gde je sve prerenderovano pri buildu.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
