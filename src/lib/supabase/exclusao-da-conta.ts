// O pedido de exclusão da conta (222, 29/11/2026), exigido pelo Google
// Play para publicar o aplicativo. A pessoa pede em /excluir-conta; o dono
// vê em /admin/logins e atende em até 30 dias.
//
// Tudo passa pela chave de serviço, DEPOIS de conferir a sessão: o login e
// o e-mail saem do Supabase Auth, nunca do navegador.

import "server-only";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { exigirSuperAdmin, tabelaAusente } from "@/lib/supabase/admin-painel";
import { enviarViaResend } from "@/lib/email";
import { escaparHtml } from "@/lib/email-base";

export type QuemPede = "equipe" | "familia";

export type SituacaoDaExclusao = {
  email: string;
  quem: QuemPede;
  /** dona da conta da empresa: a exclusão leva a empresa inteira */
  dona: boolean;
  /** o pedido em aberto, quando houver */
  pedidoEm: string | null;
  /** false enquanto a migração 222 não foi aplicada */
  tabela: boolean;
};

function servico() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("SUPABASE_SERVICE_ROLE_KEY ausente");
  return createSupabase(url, key, {
    auth: { persistSession: false },
    global: { fetch: (i: RequestInfo | URL, x?: RequestInit) => fetch(i, { ...x, cache: "no-store" }) },
  });
}

async function quemEstaLogado() {
  const {
    data: { user },
  } = await createClient().auth.getUser();
  return user;
}

/** null quando não há sessão. */
export async function situacaoDaExclusao(): Promise<SituacaoDaExclusao | null> {
  const user = await quemEstaLogado();
  if (!user?.email) return null;
  const db = servico();
  const quem: QuemPede = user.app_metadata?.portal === true ? "familia" : "equipe";

  let dona = false;
  if (quem === "equipe") {
    const { data } = await db
      .from("membros_equipe")
      .select("cargo, is_owner")
      .eq("user_id", user.id)
      .eq("status", "ativo")
      .limit(1)
      .maybeSingle();
    dona = data?.cargo === "proprietaria" || data?.is_owner === true;
  }

  const { data: pedido, error } = await db
    .from("pedido_exclusao_conta")
    .select("pedido_em")
    .eq("user_id", user.id)
    .is("atendido_em", null)
    .maybeSingle();

  return {
    email: user.email,
    quem,
    dona,
    pedidoEm: (pedido?.pedido_em as string | undefined) ?? null,
    tabela: !tabelaAusente(error),
  };
}

/** Grava o pedido e avisa o dono por e-mail. Pedir de novo não duplica. */
export async function pedirExclusaoDb(motivo: string): Promise<{ ok: true } | { erro: string }> {
  const user = await quemEstaLogado();
  if (!user?.email) return { erro: "A sua sessão terminou. Entre de novo para pedir." };
  const db = servico();
  const quem: QuemPede = user.app_metadata?.portal === true ? "familia" : "equipe";
  const texto = motivo.trim().slice(0, 500) || null;

  const { error } = await db
    .from("pedido_exclusao_conta")
    .insert({ user_id: user.id, email: user.email, quem, motivo: texto });
  if (error) {
    // o índice único: já existe um pedido aberto deste login
    if (error.code === "23505") return { ok: true };
    if (tabelaAusente(error)) return { erro: "O pedido ainda não pode ser gravado. Escreva para o contato abaixo." };
    return { erro: "Não deu para gravar o pedido agora. Tente de novo em instantes." };
  }

  const para = (process.env.SUPER_ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean)[0];
  if (para) {
    const html = `
  <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#221E1B">
    <p style="color:#928A81;margin:0 0 20px;font-size:13px"><span style="color:#6E3F5F;font-weight:700">e</span>organizei</p>
    <p style="margin:0 0 12px;line-height:1.6">Pedido de <strong>exclusão de conta</strong> (${
      quem === "familia" ? "portal da família" : "cerimonialista ou equipe"
    }): <strong>${escaparHtml(user.email)}</strong>.</p>
    ${texto ? `<p style="margin:0 0 12px;line-height:1.6;color:#6B6259">“${escaparHtml(texto)}”</p>` : ""}
    <p style="margin:0;line-height:1.6;color:#5c5d63">Prazo prometido na página: 30 dias. O pedido está no painel, em Logins.</p>
  </div>`;
    await enviarViaResend({
      to: para,
      subject: "Pedido de exclusão de conta",
      html,
      tags: [{ name: "tipo", value: "pedido_exclusao" }],
      tipo: "pedido_exclusao",
    }).catch(() => null);
  }
  return { ok: true };
}

/** Desiste do pedido ainda não atendido. */
export async function desistirDaExclusaoDb(): Promise<{ ok: true } | { erro: string }> {
  const user = await quemEstaLogado();
  if (!user) return { erro: "A sua sessão terminou. Entre de novo." };
  const { error } = await servico()
    .from("pedido_exclusao_conta")
    .delete()
    .eq("user_id", user.id)
    .is("atendido_em", null);
  if (error) return { erro: "Não deu para desfazer agora. Tente de novo em instantes." };
  return { ok: true };
}

// ------------------------------------------------------------------
// O painel do dono
// ------------------------------------------------------------------

export type PedidoDeExclusao = {
  id: string;
  userId: string | null;
  email: string;
  quem: QuemPede;
  motivo: string | null;
  pedidoEm: string;
  atendidoEm: string | null;
};

/** Os abertos e os atendidos nos últimos 90 dias. */
export async function getPedidosDeExclusao(): Promise<{ pedidos: PedidoDeExclusao[]; tabela: boolean }> {
  await exigirSuperAdmin();
  const desde = new Date(Date.now() - 90 * 86_400_000).toISOString();
  const { data, error } = await servico()
    .from("pedido_exclusao_conta")
    .select("id, user_id, email, quem, motivo, pedido_em, atendido_em")
    .or(`atendido_em.is.null,atendido_em.gte.${desde}`)
    .order("pedido_em", { ascending: false })
    .limit(200);
  if (error) return { pedidos: [], tabela: !tabelaAusente(error) };
  return {
    tabela: true,
    pedidos: (data ?? []).map((p) => ({
      id: p.id as string,
      userId: (p.user_id as string | null) ?? null,
      email: p.email as string,
      quem: p.quem as QuemPede,
      motivo: (p.motivo as string | null) ?? null,
      pedidoEm: p.pedido_em as string,
      atendidoEm: (p.atendido_em as string | null) ?? null,
    })),
  };
}

export async function marcarExclusaoAtendidaDb(id: string): Promise<void> {
  await exigirSuperAdmin();
  const { error } = await servico()
    .from("pedido_exclusao_conta")
    .update({ atendido_em: new Date().toISOString() })
    .eq("id", id)
    .is("atendido_em", null);
  if (error) throw new Error("Não deu para marcar agora. Nada mudou.");
}
