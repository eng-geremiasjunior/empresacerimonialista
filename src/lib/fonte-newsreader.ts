import localFont from "next/font/local";

// A Newsreader num módulo só dela (29/11/2026), servida do repositório
// (src/fontes/sistema, OFL): os títulos das páginas de venda e a serifada
// da Gestão comercial usam a mesma declaração. Com preload: nas páginas
// de venda ela é o título que aparece primeiro.
//
// Newsreader guarda o eixo opsz 6–72: o font-optical-sizing:auto do
// navegador ajusta o desenho pelo tamanho, como no next/font/google.
export const newsreader = localFont({
  src: [
    { path: "../fontes/sistema/Newsreader-latin-var.woff2", weight: "200 800", style: "normal" },
    { path: "../fontes/sistema/Newsreader-italic-latin-var.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Georgia", "Times New Roman", "serif"],
});
