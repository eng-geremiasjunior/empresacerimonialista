import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Marca } from "@/components/marca/Marca";
import { situacaoDoPlano } from "@/app/(app)/planos-actions";
import { precisaAssinar } from "@/lib/supabase/porta-da-assinatura";
import { getMeuCargo } from "@/lib/supabase/equipe";
import { signOut } from "@/app/(app)/actions";

// A conta, dentro do aplicativo (29/11/2026). Dentro do app nada é
// vendido (lib/no-aplicativo): o middleware manda para cá toda página de
// venda (assinatura, planos, cadastro). Aqui só a situação da conta, sem
// preço, sem botão de assinar e sem apontar para onde se assina.
export const metadata: Metadata = {
  title: "Sua conta — eorganizei",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function ContaNoAplicativo() {
  const {
    data: { user },
  } = await createClient().auth.getUser();
  if (!user) redirect("/app");
  if (user.app_metadata?.portal === true) redirect("/portal");

  const [plano, { cargo }] = await Promise.all([situacaoDoPlano().catch(() => null), getMeuCargo()]);
  const bloqueada = cargo === "proprietaria" && (await precisaAssinar().catch(() => false));
  const nomeDoPlano = !plano ? null : plano.pagante ? "Plano pago" : plano.testando ? "Em teste" : "Plano Gratuito";

  return (
    <main className="flex min-h-[100dvh] flex-col bg-marfim px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(2.5rem,env(safe-area-inset-top))] text-tinta">
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col gap-8">
        <Marca tamanho={19} />

        <section className="flex flex-col gap-2">
          <h1 className="text-[24px] font-semibold leading-tight">Sua conta</h1>
          <p className="break-all text-[15px] text-cinza2">{user.email}</p>
          {nomeDoPlano && <p className="text-[15px]">{nomeDoPlano}</p>}
        </section>

        {bloqueada ? (
          <p className="text-[15px] leading-relaxed">Esta conta está sem assinatura ativa.</p>
        ) : (
          <Link
            href="/eventos/dashboard"
            className="inline-flex h-11 items-center justify-center self-start rounded-lg bg-tinta px-5 text-[14px] font-semibold text-marfim"
          >
            Voltar aos eventos
          </Link>
        )}

        <div className="mt-auto flex flex-col items-start gap-4 border-t border-linha pt-5 text-[14px]">
          <form action={signOut}>
            <button type="submit" className="font-semibold text-tinta">
              Sair
            </button>
          </form>
          <Link href="/excluir-conta" className="text-cinza2 hover:text-tinta">
            Excluir a conta
          </Link>
        </div>
      </div>
    </main>
  );
}
