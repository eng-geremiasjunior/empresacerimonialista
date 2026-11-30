import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Marca } from "@/components/marca/Marca";
import { NotificacoesNoCelular } from "@/components/aplicativo/NotificacoesNoCelular";

// A porta do aplicativo (29/11/2026). Um app só para as três casas: o app
// Android abre nesta página, e cada pessoa escolhe por onde entra. Nomes
// das portas aprovados pelo dono: nada estreito para "noiva" (o noivo
// também entra) e a festa de 15 anos é da família (a debutante é menor).
//
// Quem já tem sessão nem vê a escolha: a equipe vai ao painel, e o
// middleware já manda quem é do portal para /portal.
export const metadata: Metadata = {
  title: "eorganizei",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const PORTAS = [
  { href: "/login", titulo: "Cerimonialista e equipe", linha: "Eventos, roteiros, fornecedores e financeiro." },
  { href: "/portal/entrar?porta=casamento", titulo: "Vou me casar", linha: "O portal do seu casamento." },
  { href: "/portal/entrar?porta=debutante", titulo: "Festa de 15 anos", linha: "O portal da festa, para a família." },
];

export default async function PortaDoAplicativo() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  // direto ao painel, e não à raiz: dentro do app a raiz volta para cá
  if (user) redirect(user.app_metadata?.portal === true ? "/portal" : "/eventos/dashboard");

  return (
    <main className="flex min-h-[100dvh] flex-col bg-marfim px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(3rem,env(safe-area-inset-top))]">
      {/* quem saiu da conta: o celular para de receber os avisos dela */}
      <NotificacoesNoCelular modo="soltar" />
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col">
        <div className="flex justify-center pt-6">
          <Marca tamanho={24} />
        </div>

        <nav aria-label="Como você entra" className="mt-auto flex flex-col">
          <p className="mb-3 text-[13px] font-medium text-cinza2">Entrar como</p>
          <ul className="flex flex-col divide-y divide-linha border-y border-linha">
            {PORTAS.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="flex min-h-[72px] items-center justify-between gap-4 py-4 outline-none transition-colors focus-visible:bg-ameixa-50 active:bg-nevoa"
                >
                  <span className="flex flex-col gap-1">
                    <span className="text-[17px] font-semibold text-tinta">{p.titulo}</span>
                    <span className="text-[14px] text-cinza2">{p.linha}</span>
                  </span>
                  <svg aria-hidden="true" width="9" height="16" viewBox="0 0 9 16" className="shrink-0 text-ameixa">
                    <path d="M1 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-8 flex justify-center gap-4 text-[13px] text-cinza">
          <a href="/privacidade" className="hover:text-tinta">
            Privacidade
          </a>
          <a href="/termos" className="hover:text-tinta">
            Termos
          </a>
        </p>
      </div>
    </main>
  );
}
