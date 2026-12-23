// Sadrzajni podaci za konverzione stranice. Menja se ovde, ne u komponentama.
// Pravilo: bez fiksnih cena (cena zavisi od uredjaja i kvara), bez izmisljenih
// recenzija. Vrednosti su korisnicki tekst (srpski, ekavica, sa dijakritikom);
// komentari ASCII.

export type Usluga = {
  slug: string;
  naziv: string;
  h1?: string; // duzi H1 samo za detalj stranu; fallback na naziv
  kratko: string; // jedna recenica za karticu
  opis: string; // sta je, jednostavnim jezikom
  zaKoga: string; // kome treba / kada
  ishod: string; // sta klijent dobije (outcome-first)
  kvarovi: string[]; // tipicni kvarovi koje resavamo (SEO + jasnoca)
  ikonica: "ves" | "frizider" | "sudo" | "sporet" | "susara" | "ugradna";
};

export const usluge: Usluga[] = [
  {
    slug: "servis-ves-masina",
    naziv: "Servis veš mašina",
    h1: "Servis i popravka veš mašina u Beogradu",
    kratko: "Popravka veš mašina svih brendova, izlazak na adresu.",
    opis:
      "Popravljamo veš mašine koje ne centrifugiraju, ne greju vodu, ne cede, prave buku, cure ili ne pale. Dijagnostiku i popravku radimo na vašoj adresi, sa originalnim ili odgovarajućim delovima.",
    zaKoga: "Za domaćinstva i poslovne korisnike kojima je stala veš mašina.",
    ishod: "Veš mašina ponovo radi ispravno, uz garanciju na popravku.",
    kvarovi: [
      "ne centrifugira ili slabo cedi",
      "ne greje vodu",
      "ne izbacuje vodu",
      "prska ili curi",
      "pravi buku ili vibrira",
      "ne pali ili prekida program",
    ],
    ikonica: "ves",
  },
  {
    slug: "servis-frizidera",
    naziv: "Servis frižidera i zamrzivača",
    h1: "Servis i popravka frižidera i zamrzivača",
    kratko: "Frižider ne hladi ili curi? Brzo izlazimo na teren.",
    opis:
      "Servisiramo frižidere, kombinovane frižidere i zamrzivače koji ne hlade, previše hlade, prave led, cure ili bučе. Punjenje freonom i zamena delova na licu mesta kad je moguće.",
    zaKoga: "Za sve kojima frižider ili zamrzivač ne drži temperaturu.",
    ishod: "Pravilno hlađenje vraćeno, hrana bezbedna, bez bacanja namirnica.",
    kvarovi: [
      "ne hladi ili ne zamrzava",
      "curi voda ispod ili unutra",
      "stvara previše leda",
      "motor radi bez prestanka",
      "bučan rad",
    ],
    ikonica: "frizider",
  },
  {
    slug: "servis-sudo-masina",
    naziv: "Servis sudo mašina",
    h1: "Servis i popravka sudo mašina",
    kratko: "Sudo mašina ne pere ili ne izbacuje vodu? Rešavamo.",
    opis:
      "Popravljamo sudo mašine koje ne peru dobro, ne greju vodu, ne izbacuju vodu, cure ili prijavljuju grešku. Čišćenje, zamena pumpi, grejača i zaptivki, na vašoj adresi.",
    zaKoga: "Za domaćinstva i ugostiteljstvo sa neispravnom sudo mašinom.",
    ishod: "Posuđe ponovo čisto, bez curenja i grešaka na displeju.",
    kvarovi: [
      "ne pere dobro",
      "ne greje vodu",
      "ne izbacuje vodu",
      "curi",
      "prijavljuje grešku",
    ],
    ikonica: "sudo",
  },
  {
    slug: "servis-sporeta-i-rerni",
    naziv: "Servis šporeta i ugradnih rerni",
    h1: "Servis i popravka šporeta i ugradnih rerni",
    kratko: "Rerna ne greje ili ploča ne radi? Popravljamo oba.",
    opis:
      "Servisiramo električne i kombinovane šporete, ugradne rerne i ploče (staklokeramika, indukcija). Zamena grejača, termostata, ventilatora i komandi, uz proveru bezbednosti.",
    zaKoga: "Za sve sa neispravnom rernom, pločom ili šporetom.",
    ishod: "Rerna i ploča ponovo greju ispravno i bezbedno.",
    kvarovi: [
      "rerna ne greje ili ne drži temperaturu",
      "ploča ne radi ili ne prepoznaje posuđe",
      "ne pali ili iskače osigurač",
      "ventilator ne radi",
    ],
    ikonica: "sporet",
  },
  {
    slug: "servis-masina-za-susenje",
    naziv: "Servis mašina za sušenje veša",
    h1: "Servis i popravka mašina za sušenje veša",
    kratko: "Sušilica ne suši ili ne greje? Brza popravka.",
    opis:
      "Popravljamo kondenzacione i mašine sa toplotnom pumpom koje ne suše, ne greju, prijavljuju punu posudu ili prave buku. Čišćenje, zamena grejača i senzora na adresi.",
    zaKoga: "Za domaćinstva sa neispravnom mašinom za sušenje veša.",
    ishod: "Sušilica ponovo suši u punom ciklusu, bez prekidanja.",
    kvarovi: [
      "ne suši ili veš ostaje vlažan",
      "ne greje",
      "prijavljuje punu posudu za vodu",
      "pravi buku",
    ],
    ikonica: "susara",
  },
  {
    slug: "servis-ugradne-tehnike",
    naziv: "Servis ugradne tehnike",
    h1: "Servis ugradne bele tehnike (aspiratori, ploče, mikrotalasne)",
    kratko: "Aspiratori, ugradne ploče i mikrotalasne pećnice.",
    opis:
      "Servisiramo ugradnu belu tehniku: aspiratore koji ne vuku ili bučе, ugradne ploče, mikrotalasne i manje kućne uređaje. Dijagnostika i popravka na licu mesta.",
    zaKoga: "Za vlasnike ugradne kuhinjske tehnike koja je prestala da radi.",
    ishod: "Ugradni uređaji ponovo rade tiho i ispravno.",
    kvarovi: [
      "aspirator ne vuče ili je bučan",
      "mikrotalasna ne greje",
      "ugradna ploča ne radi",
      "ne pali",
    ],
    ikonica: "ugradna",
  },
];

export type Brend = {
  slug: string;
  naziv: string;
  // Logo zivi u public/brendovi/<slug>.svg. Placeholder wordmark dok ne stignu
  // zvanicni logotipi - zameniti iste fajlove (naziv ostaje kao alt tekst).
  logo: string;
  kratko: string;
  opis: string;
};

// Brendovi sa starog sajta (analiza). Svaki dobija stranicu /brendovi/<slug> koja
// hvata pretrage tipa "servis <brend> Beograd".
export const brendovi: Brend[] = [
  { slug: "bosch", naziv: "Bosch", logo: "/brendovi/bosch.svg", kratko: "Servis Bosch bele tehnike u Beogradu.", opis: "Servisiramo Bosch veš mašine, frižidere, sudo mašine, rerne i ugradnu tehniku, uz odgovarajuće delove i izlazak na adresu." },
  { slug: "gorenje", naziv: "Gorenje", logo: "/brendovi/gorenje.svg", kratko: "Servis Gorenje uređaja u Beogradu.", opis: "Popravka Gorenje veš mašina, frižidera, sudo mašina i šporeta, brza dijagnostika i popravka na vašoj adresi." },
  { slug: "beko", naziv: "Beko", logo: "/brendovi/beko.svg", kratko: "Servis Beko bele tehnike u Beogradu.", opis: "Servis Beko veš mašina, frižidera, sudo mašina i rerni, sa garancijom na popravku." },
  { slug: "samsung", naziv: "Samsung", logo: "/brendovi/samsung.svg", kratko: "Servis Samsung bele tehnike u Beogradu.", opis: "Popravka Samsung veš mašina, frižidera i sudo mašina, uključujući modele sa inverter motorom." },
  { slug: "miele", naziv: "Miele", logo: "/brendovi/miele.svg", kratko: "Servis Miele uređaja u Beogradu.", opis: "Servis Miele veš mašina, sudo mašina i sušilica, pažljiv rad na premium uređajima." },
  { slug: "lg", naziv: "LG", logo: "/brendovi/lg.svg", kratko: "Servis LG bele tehnike u Beogradu.", opis: "Popravka LG veš mašina, frižidera i sudo mašina, uključujući Direct Drive i inverter modele." },
  { slug: "candy", naziv: "Candy", logo: "/brendovi/candy.svg", kratko: "Servis Candy uređaja u Beogradu.", opis: "Servis Candy veš mašina, sudo mašina i rerni, brz izlazak i odgovarajući delovi." },
  { slug: "whirlpool", naziv: "Whirlpool", logo: "/brendovi/whirlpool.svg", kratko: "Servis Whirlpool bele tehnike u Beogradu.", opis: "Popravka Whirlpool veš mašina, frižidera, sudo mašina i rerni na vašoj adresi." },
  { slug: "indesit", naziv: "Indesit", logo: "/brendovi/indesit.svg", kratko: "Servis Indesit uređaja u Beogradu.", opis: "Servis Indesit veš mašina, sudo mašina i frižidera, uz garanciju na popravku." },
];

export type Prednost = {
  naslov: string;
  tekst: string;
};

export const prednosti: Prednost[] = [
  {
    naslov: "Brz izlazak na adresu",
    tekst:
      "Javite kvar i dogovorimo termin odmah; izlazimo brzo, često istog dana, da uređaj ne stoji.",
  },
  {
    naslov: "Ceo Beograd",
    tekst:
      "Pokrivamo sve beogradske opštine i kvartove, dolazimo na vašu adresu i radimo na licu mesta.",
  },
  {
    naslov: "Svi vodeći brendovi",
    tekst:
      "Bosch, Gorenje, Beko, Samsung, Miele, LG, Candy, Whirlpool, Indesit i drugi uređaji.",
  },
  {
    naslov: "Garancija na popravku",
    tekst:
      "Na obavljen rad i ugrađene delove dajemo garanciju, pa ste mirni posle servisa.",
  },
  {
    naslov: "Bez skrivenih troškova",
    tekst:
      "Prvo dijagnostika i jasan dogovor, pa popravka; cenu znate pre nego što počnemo.",
  },
  {
    naslov: "Ocena 5,0 na Google-u",
    tekst:
      "Zadovoljne mušterije i reputacija izgrađena od 2021. godine stoje iza svakog izlaska.",
  },
];

// PLACEHOLDER brojke - POTVRDITI sa vlasnikom pre objave.
export const statistike = [
  { broj: "5,0", tekst: "ocena na Google-u" },
  { broj: "2021", tekst: "od godine osnivanja" },
  { broj: "9+", tekst: "servisiranih brendova" },
  { broj: "ceo Beograd", tekst: "područje izlaska" },
];

// Beogradske zone za lokalne signale (SEO). Faza 2: zasebne landing strane.
export const zone: string[] = [
  "Stari grad",
  "Vračar",
  "Savski venac",
  "Zvezdara",
  "Palilula",
  "Voždovac",
  "Zemun",
  "Novi Beograd",
  "Čukarica",
  "Rakovica",
  "Surčin",
  "Grocka",
  "Obrenovac",
  "Lazarevac",
  "Mladenovac",
  "Barajevo",
  "Sopot",
];

export type Recenzija = {
  ime: string;
  uloga: string;
  tekst: string;
};

// STVARNE recenzije sa Google profila (bez izmisljanja). Sekcija se prikazuje samo
// ako niz nije prazan. POPUNITI kad klijent potvrdi recenzije koje smeju javno.
export const recenzije: Recenzija[] = [];

export type Faq = {
  pitanje: string;
  odgovor: string;
};

export const faq: Faq[] = [
  {
    pitanje: "Koliko košta izlazak i popravka?",
    odgovor:
      "Cena nije fiksna jer zavisi od uređaja, kvara i potrebnih delova. Zato prvo dolazimo na dijagnostiku i dogovaramo cenu pre popravke, bez skrivenih troškova. Najbrže je da nas pozovete i opišete kvar.",
  },
  {
    pitanje: "Da li dolazite na adresu i koje delove Beograda pokrivate?",
    odgovor:
      "Da, izlazimo na vašu adresu i radimo na licu mesta. Pokrivamo ceo Beograd i sve opštine (Zvezdara, Vračar, Palilula, Novi Beograd, Zemun, Čukarica i druge).",
  },
  {
    pitanje: "Koliko brzo možete da izađete?",
    odgovor:
      "Trudimo se da izađemo što pre, često istog ili sledećeg dana, zavisno od rasporeda. Pozovite nas i odmah dogovaramo termin.",
  },
  {
    pitanje: "Dajete li garanciju na popravku?",
    odgovor:
      "Da. Na obavljen rad i ugrađene delove dajemo garanciju, pa ste sigurni u kvalitet popravke.",
  },
  {
    pitanje: "Koje brendove servisirate?",
    odgovor:
      "Servisiramo sve vodeće brendove: Bosch, Gorenje, Beko, Samsung, Miele, LG, Candy, Whirlpool, Indesit i druge. Ako niste sigurni, pozovite i recite nam model.",
  },
  {
    pitanje: "Kako da zakažem servis?",
    odgovor:
      "Najbrže je da nas pozovete telefonom. Možete i da popunite kratku formu na sajtu ili nam pišete na WhatsApp/Viber, pa vas zovemo da dogovorimo termin.",
  },
];
