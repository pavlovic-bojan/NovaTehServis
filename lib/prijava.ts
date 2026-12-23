// Jednokratna propusnica za stranicu zahvalnice (/hvala).
//
// /hvala okida lead event u merenju, pa sme da se otvori SAMO posle stvarno
// poslatog zahteva za servis. API ruta postavlja ovaj kolacic kad zahtev prodje, a
// middleware ga proverava i odmah brise: ko dodje bez njega (ukucan URL, bookmark,
// podeljen link, crawler) preusmerava se na /zakazivanje i lead event se ne okida.
export const PRIJAVA_COOKIE = "novatehservis_prijava";

// Kratko vazenje: taman da klijent stigne da otvori /hvala posle POST-a.
export const PRIJAVA_COOKIE_MAX_AGE = 120;

// Kuda ide onaj ko pokusa da otvori /hvala bez propusnice. Kosa crta na kraju
// (trailingSlash: true) da nema dodatne redirekcije.
export const PRIJAVA_FALLBACK_PUTANJA = "/zakazivanje/";

// Potvrda trazi DVA signala zajedno: trag koji forma ostavi u sessionStorage pri
// uspehu (dokaz da je zahtev stvarno poslat) i parametar koji middleware doda u
// redirekciju (da se stranica ponovo montira i potvrda prikaze bas gde forma stoji).
export const POTVRDA_KLJUC = "novatehservis-potvrda";
export const POTVRDA_PARAM = "potvrda";
