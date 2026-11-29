import type { Metadata } from "next";
import { Marca } from "@/components/marca/Marca";
import { situacaoDaExclusao, type SituacaoDaExclusao } from "@/lib/supabase/exclusao-da-conta";
import { PedidoDeExclusao } from "./PedidoDeExclusao";

// Excluir a conta (29/11/2026). O Google Play exige, para publicar o
// aplicativo, um endereço na web onde a pessoa pede a exclusão da conta e
// dos dados, dizendo o que é apagado, o que fica e por quanto tempo. É
// esta página: pública (sem sessão, ela explica e leva ao login) e a mesma
// para a cerimonialista, a equipe e a família.
export const metadata: Metadata = {
  title: "Excluir a conta — eorganizei",
  description: "Como pedir a exclusão da sua conta no eorganizei, o que é apagado e o que fica guardado.",
};
export const dynamic = "force-dynamic";

const CONTATO = "geremiaseng@outlook.com";

function OQueEExcluido({ s }: { s: SituacaoDaExclusao | null }) {
  const dona = (
    <li>
      <b>Cerimonialista dona da conta:</b> a conta da empresa inteira — eventos, clientes, fornecedores, propostas,
      financeiro, arquivos e os acessos da equipe. Se houver assinatura, ela é cancelada antes, sem nova cobrança, e os
      portais das suas clientes deixam de abrir.
    </li>
  );
  const equipe = (
    <li>
      <b>Pessoa da equipe:</b> o seu acesso. Os eventos são da empresa e continuam com a dona da conta.
    </li>
  );
  const familia = (
    <li>
      <b>Portal dos noivos ou da família:</b> o seu acesso e o que só você cadastrou nele. O que a cerimonialista cadastrou
      no evento é dela e continua com ela.
    </li>
  );
  if (!s) {
    return (
      <ul className="flex list-disc flex-col gap-2 pl-5">
        {dona}
        {equipe}
        {familia}
      </ul>
    );
  }
  return <ul className="flex list-disc flex-col gap-2 pl-5">{s.quem === "familia" ? familia : s.dona ? dona : equipe}</ul>;
}

export default async function ExcluirContaPage() {
  const s = await situacaoDaExclusao().catch(() => null);

  return (
    <main className="min-h-[100dvh] bg-marfim px-4 pb-16 pt-10 text-tinta">
      <div className="mx-auto flex max-w-xl flex-col gap-8">
        <a href="/" aria-label="eorganizei" className="self-start">
          <Marca tamanho={19} />
        </a>

        <header className="flex flex-col gap-2">
          <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.01em]">Excluir a sua conta</h1>
          <p className="text-[15px] leading-relaxed text-cinza2">
            O pedido é atendido em até 30 dias, e você recebe um e-mail quando terminar.
          </p>
        </header>

        <section className="flex flex-col gap-3">
          {s ? (
            <PedidoDeExclusao email={s.email} pedidoEm={s.pedidoEm} tabela={s.tabela} />
          ) : (
            <div className="flex flex-col gap-3">
              <p className="text-[15px] leading-relaxed">Entre na conta que você quer excluir e volte a esta página.</p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <a
                  href="/login?next=/excluir-conta"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-linha bg-white px-4 text-[14px] font-semibold text-tinta hover:border-cinza"
                >
                  Entrar como cerimonialista ou equipe
                </a>
                <a
                  href="/portal/entrar"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-linha bg-white px-4 text-[14px] font-semibold text-tinta hover:border-cinza"
                >
                  Entrar no portal
                </a>
              </div>
            </div>
          )}
        </section>

        <section className="flex flex-col gap-3 text-[15px] leading-relaxed">
          <h2 className="text-[17px] font-semibold">O que é excluído</h2>
          <OQueEExcluido s={s} />
        </section>

        <section className="flex flex-col gap-3 text-[15px] leading-relaxed">
          <h2 className="text-[17px] font-semibold">O que fica guardado</h2>
          <p>
            Só o que a lei obriga: os registros de cobrança e pagamento, por até 5 anos, e o registro deste pedido. Nada disso
            fica à vista de ninguém no sistema.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[15px] leading-relaxed">
          <h2 className="text-[17px] font-semibold">Sem acesso à conta?</h2>
          <p>
            Escreva para{" "}
            <a href={`mailto:${CONTATO}`} className="font-semibold text-ameixa">
              {CONTATO}
            </a>{" "}
            a partir do e-mail da conta, pedindo a exclusão.
          </p>
        </section>

        <p className="flex gap-4 text-[13px] text-cinza">
          <a href="/privacidade" className="hover:text-tinta">
            Política de Privacidade
          </a>
          <a href="/termos" className="hover:text-tinta">
            Termos
          </a>
        </p>
      </div>
    </main>
  );
}
