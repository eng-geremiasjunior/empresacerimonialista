"use client";

import { useState, useTransition } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { desistirDaExclusao, pedirExclusao, type ResultadoDaExclusao } from "./actions";

const DIA = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" });

function Enviar() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center self-start rounded-lg bg-tinta px-5 text-[14px] font-semibold text-marfim disabled:opacity-60"
    >
      {pending ? "Enviando…" : "Pedir a exclusão da conta"}
    </button>
  );
}

export function PedidoDeExclusao({ email, pedidoEm, tabela }: { email: string; pedidoEm: string | null; tabela: boolean }) {
  const [estado, acao] = useFormState<ResultadoDaExclusao, FormData>(pedirExclusao, {});
  const [desistindo, comecar] = useTransition();
  const [erroDesistir, setErroDesistir] = useState("");

  if (pedidoEm) {
    const limite = new Date(new Date(pedidoEm).getTime() + 30 * 86_400_000);
    return (
      <div className="flex flex-col gap-3 text-[15px] leading-relaxed">
        <p>
          Pedido feito em {DIA.format(new Date(pedidoEm))} para <b className="break-all">{email}</b>. A conta é excluída até{" "}
          {DIA.format(limite)}.
        </p>
        <button
          type="button"
          disabled={desistindo}
          onClick={() =>
            comecar(async () => {
              setErroDesistir("");
              const r = await desistirDaExclusao();
              if (r.erro) setErroDesistir(r.erro);
            })
          }
          className="self-start text-[14px] font-semibold text-ameixa underline-offset-4 hover:underline disabled:opacity-60"
        >
          {desistindo ? "Desfazendo…" : "Desistir do pedido"}
        </button>
        {erroDesistir && <p className="text-[14px] text-red-700">{erroDesistir}</p>}
      </div>
    );
  }

  return (
    <form action={acao} className="flex flex-col gap-4">
      <p className="text-[15px] leading-relaxed">
        Conta: <b className="break-all">{email}</b>
      </p>
      <label className="flex flex-col gap-1.5">
        <span className="text-[14px] font-medium text-cinza2">Quer dizer o motivo? (opcional)</span>
        <textarea
          name="motivo"
          maxLength={500}
          rows={3}
          className="rounded-lg border border-linha bg-white px-3 py-2 text-[15px] outline-none focus:border-ameixa focus:ring-2 focus:ring-ameixa-50"
        />
      </label>
      <label className="flex items-start gap-2.5 text-[15px] leading-snug">
        <input type="checkbox" name="entendi" value="1" required className="mt-1 h-4 w-4 accent-[#6E3F5F]" />
        <span>Entendi que, depois de excluída, a conta não volta.</span>
      </label>
      <Enviar />
      {!tabela && <p className="text-[14px] text-cinza2">Se o envio falhar, use o e-mail de contato abaixo.</p>}
      {estado.erro && <p className="text-[14px] text-red-700">{estado.erro}</p>}
    </form>
  );
}
