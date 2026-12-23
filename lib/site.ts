export const site = {
  name: "NovaTeh Servis",
  shortName: "NovaTeh",
  tagline: "Servis bele tehnike u Beogradu",
  slogan: "Brza popravka bele tehnike",
  url: process.env.SITE_URL || "https://novatehservis.com",
  // Fiksni brend domen za vidljivi tekst (nezavisan od SITE_URL env-a, koji lokalno
  // moze biti localhost). Koristi se u pravnim stranicama i slicnom copy-ju.
  domain: "novatehservis.com",
  // POTVRDITI: pun pravni naziv (preduzetnik) iz registra, za pravne strane i schema.
  legalName: "NovaTeh Servis",
  description:
    "Servis bele tehnike u Beogradu. Brza popravka ves masina, frizidera, sudo masina, sporeta i rerni. Izlazak na adresu po celom Beogradu, svi vodeci brendovi.",
  // POTVRDITI: zvanicni email za prijem zahteva.
  email: "info@novatehservis.com",
  // Pravi broj sa starog sajta (analiza). Klik-poziv je primarni CTA.
  phoneDisplay: "064 486 3046",
  phoneHref: "tel:+381644863046",
  // Instant poruke kao sekundarni brzi kanal.
  whatsappHref: "https://wa.me/381644863046",
  viberHref: "viber://chat?number=%2B381644863046",
  // Osnovano i podrucje rada.
  osnovano: "2021",
  podrucje: "Beograd",
  address: {
    // NAP: jedna servisna adresa svuda (uskladjivanje iz analize). POTVRDITI konacnu.
    street: "Bulevar kralja Aleksandra 614",
    postal: "11050",
    city: "Beograd",
    country: "Srbija",
  },
  // POTVRDITI radno vreme sa vlasnikom.
  radnoVreme: "Svakog dana, po dogovoru",
  social: {
    // POTVRDITI tacne linkove (Facebook stranica ima 2.600+ pratilaca po analizi).
    facebook: "https://www.facebook.com/novatehservis",
    instagram: "",
    google: "",
  },
  // Footer kredit: dofollow link koji prenosi SEO snagu ka WebCodeTeam-u.
  developer: {
    name: "webcodeteam.com",
    url: "https://webcodeteam.com",
  },
  // Google Tag Manager kontejner (javni ID). Prazno dok se ne napravi kontejner;
  // GA4 i okidaci (generate_lead na /hvala) podesavaju se u GTM UI, ne u kodu.
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
} as const;
