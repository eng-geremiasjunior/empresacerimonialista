import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { cormorant, playfair } from "@/lib/fontes-site";
import { marcellus } from "@/lib/fonte-marcellus";
import { greatVibes, instrumentSerif, karla, manrope, syne } from "@/lib/fontes-extras";
import { inter } from "@/lib/fontes-raiz";

// As fontes das propostas públicas ficam AQUI, no layout, e não na
// página: next/font resolve a família na compilação do módulo, e
// declarar a mesma família em arquivos irmãos quebra o build de
// produção (o dev não reclama). Mesma regra escrita em
// confirmar/layout.tsx e guia/layout.tsx — a página de orçamento era a
// única que ainda desobedecia.
//
// Cormorant nos títulos de casamento, Playfair no debutante clássico,
// Syne no glam, Great Vibes na cursiva do Maison, Inter no corpo de
// todos.

// Desde 29/11/2026 as fontes são locais (lib/fontes-*), declaradas uma
// vez só: o next/font/google derrubou builds seguidos na Vercel.
// As variáveis de sempre viram apelidos das famílias locais.
const VARIAVEIS = {
  "--font-titulo": cormorant.style.fontFamily,
  "--font-playfair": playfair.style.fontFamily,
  "--font-syne": syne.style.fontFamily,
  "--font-cursiva": greatVibes.style.fontFamily,
  "--font-instrument": instrumentSerif.style.fontFamily,
  "--font-manrope": manrope.style.fontFamily,
  "--font-marcellus": marcellus.style.fontFamily,
  "--font-karla": karla.style.fontFamily,
  "--font-inter": inter.style.fontFamily,
} as CSSProperties;

export const metadata: Metadata = {
  // O título real vem do generateMetadata da página, com o nome da
  // empresa; este é só o fallback de quem cair no /orcamento sem hash.
  title: "Sua proposta",
  // proposta comercial pessoal: fora do índice de buscadores
  robots: { index: false, follow: false },
};

export default function OrcamentoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={VARIAVEIS}>
      {children}
    </div>
  );
}
