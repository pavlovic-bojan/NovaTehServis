// Jedan izvor istine za pristanak na kolacice: i baner i dugme u futeru gadjaju
// isti kljuc, pa ne moze da se desi da se raziđu.
export const PRISTANAK_KLJUC = "cookie-consent";

// Navigacija i osvezavanje idu kroz objekat, radi lakseg testiranja i jedinstvenog
// mesta za promenu ponasanja.
export const stranica = {
  osvezi() {
    window.location.reload();
  },
  idiNa(url: string) {
    window.location.assign(url);
  },
};
