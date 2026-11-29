import localFont from "next/font/local";

// As fontes da RAIZ (todo o sistema), servidas do repositório desde
// 29/11/2026: o next/font/google derrubou três builds seguidos na Vercel
// (o Google Fonts respondeu algo que o Next não leu). Arquivos woff2
// latin em src/fontes/sistema, OFL.txt junto. Declaradas UMA vez: a
// mesma família declarada em dois módulos quebra o build de produção.
//
// Inter e Instrument Sans são variáveis (um arquivo cobre os pesos);
// IBM Plex Mono não tem versão variável, vai um arquivo por peso.

export const inter = localFont({
  src: "../fontes/sistema/Inter-latin-var.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-title",
  display: "swap",
});

export const instrumentSans = localFont({
  src: "../fontes/sistema/InstrumentSans-latin-var.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-ui",
  display: "swap",
});

export const plexMono = localFont({
  src: [
    { path: "../fontes/sistema/IBMPlexMono-latin.woff2", weight: "400", style: "normal" },
    { path: "../fontes/sistema/IBMPlexMono-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../fontes/sistema/IBMPlexMono-latin-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  // monoespaçada: medir contra Arial ou Times desalinharia as colunas
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Consolas", "monospace"],
});
