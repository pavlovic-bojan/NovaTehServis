import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Zaštita podataka",
  description: "Kako NovaTeh Servis prikuplja, koristi i štiti vaše lične podatke.",
  path: "/zastita-podataka",
  noindex: true,
});

export default function ZastitaPodatakaPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="prose-nt">
        <h1 className="text-4xl font-bold leading-tight tracking-tight">
          Zaštita podataka i politika privatnosti
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Poslednje ažuriranje: 23. decembar 2026.
        </p>

        <p>
          {site.legalName} (&quot;mi&quot;, &quot;nas&quot;, &quot;naš&quot;) upravlja sajtom {site.domain}. Ova stranica objašnjava koje podatke prikupljamo, zašto ih prikupljamo i kako ih štitimo. Odnosi se na sve posetioce sajta i sve koji nam se obrate preko formi ili kontakt podataka.
        </p>

        <h2>Podaci koje prikupljamo</h2>
        <p>
          Kada pošaljete zahtev za servis ili nas kontaktirate, prikupljamo podatke koje sami unesete:
        </p>
        <ul>
          <li>ime i prezime,</li>
          <li>kontakt (broj telefona ili email adresu),</li>
          <li>podatke o kvaru (uređaj, brend, adresa izlaska, opis),</li>
          <li>sadržaj poruke koju nam pošaljete.</li>
        </ul>
        <p>
          Ne tražimo i ne prikupljamo osetljive lične podatke. Podatke o plaćanju (kartice i slično) ne prikupljamo niti obrađujemo preko sajta.
        </p>

        <h2>Kako koristimo vaše podatke</h2>
        <p>
          Vaše podatke koristimo isključivo da vas kontaktiramo u vezi sa vašim zahtevom, da dogovorimo termin izlaska majstora i da izvedemo servis. Nikada ne prodajemo, ne iznajmljujemo i ne delimo vaše podatke trećim stranama u marketinške svrhe.
        </p>

        <h2>Kolačići i analitika</h2>
        <p>
          Sajt može da koristi Google Tag Manager za učitavanje alata za merenje posećenosti (na primer Google Analytics). Ti alati mogu da postave kolačiće i da obrađuju anonimizovane podatke o korišćenju sajta (posećene stranice, tip uređaja, približna lokacija) kako bismo razumeli kako se sajt koristi i poboljšali ga.
        </p>
        <p>
          Kolačiće možete u svakom trenutku da odbijete ili obrišete u podešavanjima svog pretraživača. Neophodni kolačići, koji omogućavaju osnovno funkcionisanje sajta, uvek su aktivni.
        </p>

        <h2>Usluge trećih strana</h2>
        <p>Za rad sajta i obradu zahteva koristimo pouzdane pružaoce usluga:</p>
        <ul>
          <li>
            <strong>Resend</strong> - za slanje zahteva sa formi na naš email. Podaci iz forme prosleđuju se preko ove usluge našem timu.
          </li>
          <li>
            <strong>Cloudflare</strong> - infrastruktura na kojoj se sajt hostuje, i Turnstile zaštita formi od zloupotrebe. Cloudflare može da obrađuje tehničke podatke (IP adresa, tip pretraživača) u okviru pružanja usluge.
          </li>
          <li>
            <strong>Google</strong> - Google Tag Manager i eventualni alati za analitiku, kako je opisano iznad.
          </li>
        </ul>
        <p>Svaki od ovih pružalaca ima sopstvenu politiku privatnosti kojom uređuje obradu podataka.</p>

        <h2>Čuvanje podataka</h2>
        <p>
          Zahtevi i poruke sa formi šalju se našem timu i čuvaju se samo onoliko koliko je potrebno da odgovorimo na vaš zahtev i izvedemo servis, odnosno u skladu sa zakonskim obavezama. Kada podaci više nisu potrebni, brišemo ih.
        </p>

        <h2>Bezbednost</h2>
        <p>
          Primenjujemo razumne tehničke i organizacione mere da zaštitimo vaše podatke od neovlašćenog pristupa, gubitka ili zloupotrebe. Nijedan prenos podataka preko interneta nije potpuno bezbedan, ali se trudimo da rizik svedemo na najmanju moguću meru.
        </p>

        <h2>Vaša prava</h2>
        <p>
          U skladu sa važećim propisima o zaštiti podataka o ličnosti, imate pravo da:
        </p>
        <ul>
          <li>zatražite uvid u lične podatke koje čuvamo o vama,</li>
          <li>zatražite ispravku netačnih podataka,</li>
          <li>zatražite brisanje svojih podataka,</li>
          <li>povučete saglasnost ili se usprotivite obradi.</li>
        </ul>
        <p>
          Da ostvarite bilo koje od ovih prava, pišite nam na{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> ili nas kontaktirajte preko{" "}
          <Link href="/kontakt">kontakt stranice</Link>.
        </p>

        <h2>Izmene</h2>
        <p>
          Ovu stranicu možemo povremeno da ažuriramo. Sve izmene objavljujemo ovde, uz novi datum poslednjeg ažuriranja na vrhu.
        </p>

        <h2>Kontakt</h2>
        <p>Za sva pitanja o zaštiti podataka obratite nam se:</p>
        <ul>
          <li>
            Email: <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            Telefon: <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </li>
          <li>
            Adresa: {site.address.street}, {site.address.postal} {site.address.city}
          </li>
        </ul>

        <p className="text-sm text-muted-foreground">
          Napomena: ovo je radna verzija. Pre objave uskladiti sa pravnim savetom i konkretnim uslugama koje se koriste.
        </p>
      </div>
    </section>
  );
}
