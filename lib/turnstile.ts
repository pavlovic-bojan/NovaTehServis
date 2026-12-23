// Cloudflare Turnstile javni site key. Nije tajna: ionako se inline-uje u klijentski
// bundle. Podrazumevano je zvanicni Turnstile TEST kljuc (uvek prolazi, radi na svakom
// hostu), pa forma radi i pre podesavanja. Pravi kljuc za novatehservis.com postavlja
// se preko NEXT_PUBLIC_TURNSTILE_SITE_KEY. Tajni par je TURNSTILE_SECRET_KEY (Worker
// secret).
export const TURNSTILE_SITE_KEY_DEFAULT = "1x00000000000000000000AA";

export function turnstileSiteKey(): string {
  return process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || TURNSTILE_SITE_KEY_DEFAULT;
}
