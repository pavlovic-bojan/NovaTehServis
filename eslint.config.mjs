import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// Flat config (ESLint 9). Next 16 je uklonio `next lint`, pa se ESLint poziva
// direktno preko svog CLI-ja - videti skriptu `lint` u package.json.
const config = [
  {
    // Generisano i build izlaz: nema smisla lintovati, a usporava.
    ignores: [
      ".next/**",
      ".open-next/**",
      "lib/generated/**",
      "next-env.d.ts",
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
];

export default config;
