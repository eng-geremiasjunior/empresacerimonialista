import localFont from "next/font/local";

// As fontes da página da cerimonialista (/cerimonialista) e das propostas
// públicas (/orcamento), servidas do repositório
// desde 29/11/2026 (src/fontes/sistema, OFL.txt junto): o
// next/font/google derrubou três builds seguidos na Vercel.
//
// Declaradas UMA vez: a mesma família declarada em dois módulos quebra o
// build de produção. Quem precisa de outro nome de variável CSS faz o
// apelido no próprio layout (style com `fonte.style.fontFamily`).
//
// preload:false em todas: cada página usa duas ou três destas, e o
// navegador só baixa a @font-face que algum texto na tela usa. Com
// preload, toda página que importa este módulo pré-carregaria todas.

export const archivo = localFont({
  src: "../fontes/sistema/Archivo-latin-var.woff2",
  weight: "100 900",
  style: "normal",
  preload: false,
  display: "swap",
  fallback: ["sans-serif"],
});

export const gilda = localFont({
  src: "../fontes/sistema/GildaDisplay-latin.woff2",
  weight: "400",
  style: "normal",
  preload: false,
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const manrope = localFont({
  src: "../fontes/sistema/Manrope-latin-var.woff2",
  weight: "200 800",
  style: "normal",
  preload: false,
  display: "swap",
  fallback: ["sans-serif"],
});

export const syne = localFont({
  src: "../fontes/sistema/Syne-latin-var.woff2",
  weight: "400 800",
  style: "normal",
  preload: false,
  display: "swap",
  fallback: ["sans-serif"],
});

export const greatVibes = localFont({
  src: "../fontes/sistema/GreatVibes-latin.woff2",
  weight: "400",
  style: "normal",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["cursive"],
});

export const instrumentSerif = localFont({
  src: [
    { path: "../fontes/sistema/InstrumentSerif-latin.woff2", weight: "400", style: "normal" },
    { path: "../fontes/sistema/InstrumentSerif-italic-latin.woff2", weight: "400", style: "italic" },
  ],
  preload: false,
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

export const karla = localFont({
  src: [
    { path: "../fontes/sistema/Karla-latin-var.woff2", weight: "200 800", style: "normal" },
    { path: "../fontes/sistema/Karla-italic-latin-var.woff2", weight: "200 800", style: "italic" },
  ],
  preload: false,
  display: "swap",
  fallback: ["sans-serif"],
});
