"use client";

// Os pedidos de exclusão da conta (222, 29/11/2026), vindos de
// /excluir-conta. Prazo prometido na página: 30 dias. A exclusão em si
// ainda é feita fora daqui; o botão só marca que terminou.

import { useState, useTransition } from "react";
import Link from "next/link";
import { marcarExclusaoAtendida } from "../actions";
import type { PedidoDeExclusao } from "@/lib/supabase/exclusao-da-conta";

const DIA = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" });

function faltam(pedidoEm: string, agora: number): string {
  const d = Math.ceil((new Date(pedidoEm).getTime() + 30 * 86_400_000 - agora) / 86_400_000);
  if (d < 0) return `prazo vencido há ${-d} ${-d === 1 ? "dia" : "dias"}`;
  if (d === 0) return "prazo vence hoje";
  return `prazo em ${d} ${d === 1 ? "dia" : "dias"}`;
}

function Atender({ id }: { id: string }) {
  const [pendente, comecar] = useTransition();
  const [erro, setErro] = useState("");
  return (
    <span className="flex items-center gap-2">
      <button
        type="button"
        disabled={pendente}
        onClick={() => {
          if (!confirm("Marcar como atendido? Faça isso só depois de excluir a conta.")) return;
          comecar(async () => {
            const r = await marcarExclusaoAtendida(id);
            setErro(r.error ?? "");
          });
        }}
        className="rounded-md border border-[#d3d3cf] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#1c1d21] hover:border-[#9a9ba1] disabled:opacity-50"
      >
        {pendente ? "Marcando…" : "Marcar como atendido"}
      </button>
      {erro && <span className="text-xs text-red-700">{erro}</span>}
    </span>
  );
}

export function PedidosDeExclusao({ pedidos, tabela, agora }: { pedidos: PedidoDeExclusao[]; tabela: boolean; agora: number }) {
  if (!tabela) return <p className="text-sm text-stone-500">Aplique a migração 222 para receber os pedidos.</p>;
  if (pedidos.length === 0) return <p className="text-sm text-stone-500">Nenhum pedido nos últimos 90 dias.</p>;
  return (
    <ul className="flex flex-col divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white">
      {pedidos.map((p) => (
        <li key={p.id} className="flex flex-col gap-1.5 px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            {p.userId ? (
              <Link href={`/admin/logins?id=${p.userId}`} className="break-all text-sm font-semibold text-stone-900 hover:underline">
                {p.email}
              </Link>
            ) : (
              <span className="break-all text-sm font-semibold text-stone-900">{p.email}</span>
            )}
            <span className="text-xs text-stone-500">
              {p.quem === "familia" ? "portal" : "cerimonialista ou equipe"} · pedido em {DIA.format(new Date(p.pedidoEm))}
              {" · "}
              {p.atendidoEm ? (
                <span className="text-[#4d5c43]">atendido em {DIA.format(new Date(p.atendidoEm))}</span>
              ) : (
                <span className="text-amber-800">{faltam(p.pedidoEm, agora)}</span>
              )}
            </span>
          </div>
          {p.motivo && <p className="text-[13px] text-stone-600">&ldquo;{p.motivo}&rdquo;</p>}
          {!p.atendidoEm && <Atender id={p.id} />}
        </li>
      ))}
    </ul>
  );
}
