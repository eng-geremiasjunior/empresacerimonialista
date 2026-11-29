import type { Metadata } from "next";
import { inter, instrumentSans, plexMono } from "@/lib/fontes-raiz";
import "./globals.css";
import { SCRIPT_DO_APLICATIVO } from "@/lib/no-aplicativo";
import { ImpressaoDoNavegador } from "@/components/ImpressaoDoNavegador";

// Faces reais do Celebra Pro Design System. Antes disto o app declarava as
// famílias nos componentes mas nunca as carregava — caía no fallback do
// sistema, e a distância entre mockup e tela vinha muito daqui.
// As faces moram em lib/fontes-raiz (arquivos no repositório, 29/11/2026).

// O ícone da aba do navegador, declarado na RAIZ para valer em tudo: a
// área profissional, o portal e as telas públicas (convite, guia, posto
// da recepção). Antes disto só o portal instalado no celular tinha
// ícone; no computador a aba do sistema abria com o globo cinza do
// navegador, ao lado de dez outras abas iguais.
//
// O SVG vem primeiro porque é nítido em qualquer tela e não pesa nada; o
// PNG fica para quem não lê SVG, e o favicon.ico para quem nem lê a
// etiqueta e pede /favicon.ico direto (leitores de link, o Slack, o
// WhatsApp montando a prévia).
export const metadata: Metadata = {
  title: "eorganizei",
  description: "Gestão simples para cerimonialistas",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  // verificação dos domínios na Meta (06/10/2026): o Gerenciador de Negócios
  // lê a metatag na página inicial de cada domínio. Um código por domínio,
  // e as duas em toda página — a Meta aceita várias e cada domínio confere
  // a sua (a raiz do casamento. leva a /portal/entrar). Públicas por
  // natureza, não são segredo.
  other: {
    "facebook-domain-verification": [
      "3j2iqe49tl636dqzx06bn3ra5b6rlj", // eorganizei.com.br
      "cex7glxip8ojo7126ho7wbgivey85a", // casamento.eorganizei.com.br
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // o ScriptRevelar dos sites põe a classe sm-js aqui antes da hidratação
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* dentro do aplicativo, data-app no <html> antes da primeira pintura:
            esconde o que vende (.fora-do-app, lib/no-aplicativo) */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_DO_APLICATIVO }} />
      </head>
      <body
        className={`${inter.variable} ${instrumentSans.variable} ${plexMono.variable} min-h-screen bg-stone-50 font-sans text-stone-900 antialiased`}
      >
        {children}
        <ImpressaoDoNavegador />
      </body>
    </html>
  );
}
