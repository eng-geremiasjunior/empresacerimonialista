import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { garamond, jost } from "@/lib/fontes-convite";
import { bodoni } from "@/lib/fontes-site";
import { archivo, gilda, manrope } from "@/lib/fontes-extras";
import "./vitrine.css";
import "./capitulos.css";
import "./curadoria.css";

// A vitrine profissional tem dois modelos, cada um com a sua voz:
//   * Clássico: EB Garamond nos títulos e citações, Jost no texto (a voz do
//     portal da cliente; desenho do Claude Design, 16/09/2026);
//   * Capítulos: Bodoni Moda nos títulos e numerais, Archivo no texto
//     (Claude Design, "Modelo 3 — Capítulos", 16/09/2026);
//   * Curadoria: Gilda Display no nome, títulos, citações e numerais,
//     Manrope na interface (Claude Design, "Modelo 5 — Curadoria",
//     18/09/2026).
// Não é o painel do eOrganizei: a área profissional (Inter / Instrument
// Sans) não entra aqui.
//
// As fontes moram no layout e não na página: next/font resolve a família
// na compilação do módulo, e declarar a mesma família em arquivos irmãos
// quebra o build de produção (lição do /confirmar). Variáveis próprias,
// porque o desenho usa o peso 600 da Jost, que o portal não carrega.
//
// As do Capítulos e da Curadoria não são pré-carregadas: a rota é a mesma para os dois
// modelos, e a vitrine clássica não deve baixar fonte que não usa (sem o
// aviso antecipado, o navegador só busca a fonte quando a folha a pede).

// Desde 29/11/2026 as fontes são locais (lib/fontes-*), declaradas uma
// vez só: o next/font/google derrubou builds seguidos na Vercel.
// As variáveis de sempre viram apelidos das famílias locais.
const VARIAVEIS = {
  "--fonte-vitrine-titulo": garamond.style.fontFamily,
  "--fonte-vitrine-corpo": jost.style.fontFamily,
  "--fonte-cap-titulo": bodoni.style.fontFamily,
  "--fonte-cap-corpo": archivo.style.fontFamily,
  "--fonte-cu-titulo": gilda.style.fontFamily,
  "--fonte-cu-corpo": manrope.style.fontFamily,
} as CSSProperties;

export const metadata: Metadata = {
  // o título e a indexação de verdade vêm da página, com os dados dela;
  // isto é o fallback de quem cair num endereço que não existe
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default function PaginaCerimonialistaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={VARIAVEIS}>
      {children}
    </div>
  );
}
