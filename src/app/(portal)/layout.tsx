import type { Metadata } from "next";
import { garamond, jost } from "@/lib/fontes-convite";
import "./portal.css";
import "./portal-v2.css";
import { Presenca } from "@/components/Presenca";

// As duas famílias do portal, e nenhuma terceira. A EB Garamond faz o
// gesto (nome do evento, títulos, números); a Jost desaparece atrás da
// informação. Carregadas aqui, não no layout raiz: a área profissional
// não usa nenhuma das duas.
// Desde 29/11/2026 as fontes são locais (lib/fontes-*), declaradas uma
// vez só: o next/font/google derrubou builds seguidos na Vercel.

export const metadata: Metadata = {
  title: "Seu evento",
  // O portal é área privada da cliente: fora do índice de buscadores.
  robots: { index: false, follow: false },
};

export default function PortalRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${garamond.variable} ${jost.variable}`}>
      {children}
      {/* o sinal de "estou aqui" (08/10/2026): o painel do dono vê o casal
          ao vivo e o uso por tela, como já via a cerimonialista. Sem sessão
          (portas de entrar) ou sem vínculo de equipe, o banco ignora */}
      <Presenca />
    </div>
  );
}
