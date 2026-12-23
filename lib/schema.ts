import { site } from "@/lib/site";
import { saKosomCrtom } from "@/lib/seo";
import { faq } from "@/lib/content";

// Servis bele tehnike je lokalni biznis koji izlazi na adresu. LocalBusiness daje
// Google-u adresu, telefon i podrucje rada za lokalne rezultate i AI prikaz.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  telephone: site.phoneHref.replace("tel:", ""),
  description: site.description,
  image: `${site.url}/og-default.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postal,
    addressLocality: site.address.city,
    addressCountry: "RS",
  },
  areaServed: { "@type": "City", name: "Beograd" },
  foundingDate: site.osnovano,
  sameAs: [site.social.facebook, site.social.instagram, site.social.google].filter(
    Boolean,
  ),
};

// Schema za pojedinacnu uslugu (/usluge/<slug>) ili servis brenda (/brendovi/<slug>).
// Bez cene: cena zavisi od uredjaja i kvara (offers se namerno izostavlja).
export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${site.url}${saKosomCrtom(path)}`,
    areaServed: { "@type": "City", name: "Beograd" },
    provider: {
      "@type": "LocalBusiness",
      name: site.name,
      url: site.url,
      telephone: site.phoneHref.replace("tel:", ""),
    },
  };
}

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.pitanje,
    acceptedAnswer: { "@type": "Answer", text: f.odgovor },
  })),
};

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${saKosomCrtom(it.path)}`,
    })),
  };
}
