"use server";

// Server actions do painel do dono. O gate roda DENTRO de cada função da
// camada de dados (exigirSuperAdmin) — aqui só traduzimos formulário e
// devolvemos erro legível. Nenhuma action confia no gate da página.

import { revalidatePath } from "next/cache";
import {
  type AgoraDaConta,
  avisarRespostaPorEmailDb,
  getAgoraDasContas,
  definirBanimentoDb,
  definirContaDaCasaDb,
  responderSuporteDb,
  type ResultadoDoAviso,
  salvarAssinaturaDb,
  salvarGastoDb,
  salvarPortaoDoTesteDb,
  salvarPaletaDoSistemaDb,
  salvarAjustesDaIaDb,
} from "@/lib/supabase/admin-painel";
import { prorrogarTesteDb, salvarNotaDb } from "@/lib/supabase/admin-contas";
import { encerrarSemelhantesDb } from "@/lib/supabase/admin-semelhantes";
import {
  type EmailDoPainel,
  enviarEmailDaContaDb,
  previaEmailDaContaDb,
} from "@/lib/supabase/admin-email";
import { salvarDegrauDb, salvarPlanoDb } from "@/lib/supabase/admin-planos";
import { marcarContatadoDb } from "@/lib/supabase/admin-cadastro-interrompido";
import {
  apagarCustoDb,
  copiarRecorrentesDb,
  marcarCustoPagoDb,
  salvarAjustesDb,
  salvarCustoDb,
  salvarSaldoDb,
} from "@/lib/supabase/admin-receita";
import { desmascararDinheiro } from "@/lib/format";
import { decidirSiteDb, tirarSiteDoArDb } from "@/lib/supabase/admin-sites";
import {
  apagarCadastroPendenteDb,
  confirmarEmailDoLoginDb,
  encerrarSessoesDb,
  mandarLinkDeSenhaDb,
  reenviarConfirmacaoDb,
  trocarEmailDoLoginDb,
} from "@/lib/supabase/admin-logins";
import { ehCodigoDoPlano } from "@/lib/planos";
import { PALETAS } from "@/lib/paletas-do-sistema";
import { marcarExclusaoAtendidaDb } from "@/lib/supabase/exclusao-da-conta";

export type ResultadoAdmin = { ok?: boolean; error?: string };

// Os dois planos herdados que a 147 mantém fora do catálogo: 'piloto'
// (quem nunca assinou) e 'cortesia' (conta sem limite, por decisão do
// dono). Junto com os três do catálogo, são o vocabulário inteiro do
// CHECK de assinaturas.plano.
const PLANOS_HERDADOS = ["piloto", "cortesia"];

function planoAceito(plano: string): boolean {
  return ehCodigoDoPlano(plano) || PLANOS_HERDADOS.includes(plano);
}

export async function salvarAssinatura(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const empresaId = String(formData.get("empresa_id") ?? "");
    const status = String(formData.get("status") ?? "trial");
    if (!empresaId) return { error: "Conta inválida." };
    if (!["trial", "ativa", "pausada", "cancelada"].includes(status)) {
      return { error: "Status inválido." };
    }
    // O CHECK do banco recusaria de todo jeito, mas a mensagem do
    // Postgres não diz ao dono qual era a lista.
    const plano = String(formData.get("plano") ?? "").trim();
    if (!planoAceito(plano)) {
      return {
        error:
          "Plano inválido. Aceitos: essencial, profissional, master, cortesia ou piloto.",
      };
    }
    const valor = desmascararDinheiro(String(formData.get("valor") ?? "")) ?? 0;

    await salvarAssinaturaDb({
      empresaId,
      plano,
      valorMensal: valor,
      status: status as "trial" | "ativa" | "pausada" | "cancelada",
      observacao: String(formData.get("observacao") ?? "").trim() || null,
    });
    revalidarPainel();
    revalidatePath(`/admin/contas/${empresaId}`);
    return { ok: true };
  } catch (e) {
    console.error("[vela:admin] salvarAssinatura:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

export async function salvarGasto(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const mes = String(formData.get("mes") ?? "");
    if (!/^\d{4}-\d{2}$/.test(mes)) return { error: "Mês inválido." };
    const valor = desmascararDinheiro(String(formData.get("valor") ?? ""));
    if (valor === null) return { error: "Informe o valor gasto." };
    await salvarGastoDb(mes, valor);
    revalidarPainel();
    return { ok: true };
  } catch (e) {
    console.error("[vela:admin] salvarGasto:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

export async function definirBanimento(
  empresaId: string,
  banir: boolean
): Promise<ResultadoAdmin & { afetados?: number }> {
  try {
    if (!empresaId) return { error: "Conta inválida." };
    const { afetados } = await definirBanimentoDb(empresaId, banir);
    revalidarPainel();
    revalidatePath(`/admin/contas/${empresaId}`);
    return { ok: true, afetados };
  } catch (e) {
    console.error("[vela:admin] definirBanimento:", e);
    return {
      error: e instanceof Error ? e.message : "Não foi possível alterar.",
    };
  }
}

/** "Manter esta e encerrar as outras" — o grupo é relido no servidor. */
export async function encerrarSemelhantes(manter: string): Promise<ResultadoAdmin & { encerradas?: number }> {
  try {
    if (!manter) return { error: "Conta inválida." };
    const { encerradas } = await encerrarSemelhantesDb(manter);
    revalidarPainel();
    return { ok: true, encerradas };
  } catch (e) {
    console.error("[vela:admin] encerrarSemelhantes:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível encerrar." };
  }
}

export async function salvarPortaoDoTeste(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const aberto = String(formData.get("aberto") ?? "") === "1";
    const dias = Number(String(formData.get("dias") ?? "7").replace(/\D/g, "")) || 7;
    await salvarPortaoDoTesteDb({ aberto, dias });
    revalidarPainel();
    revalidatePath("/planos");
    return { ok: true };
  } catch (e) {
    console.error("[vela:admin] salvarPortaoDoTeste:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

/**
 * A resposta do dono a uma conversa da caixinha de suporte (161). Sai
 * também por e-mail; o que o envio fez volta junto, para a tela dizer.
 */
export async function responderSuporte(
  userId: string,
  texto: string
): Promise<ResultadoAdmin & Partial<ResultadoDoAviso>> {
  try {
    if (!userId) return { error: "Conversa inválida." };
    const aviso = await responderSuporteDb(userId, texto);
    revalidatePath("/admin/suporte");
    return { ok: true, ...aviso };
  } catch (e) {
    console.error("[eorganizei:admin] responderSuporte:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível responder." };
  }
}

/** O aviso por e-mail de uma resposta que ficou sem ele. */
export async function avisarRespostaPorEmail(
  mensagemId: string
): Promise<ResultadoAdmin & Partial<ResultadoDoAviso>> {
  try {
    if (!mensagemId) return { error: "Resposta inválida." };
    const aviso = await avisarRespostaPorEmailDb(mensagemId);
    revalidatePath("/admin/suporte");
    return { ok: true, ...aviso };
  } catch (e) {
    console.error("[eorganizei:admin] avisarRespostaPorEmail:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível avisar." };
  }
}

/** Marca (ou desmarca) uma conta como da casa: fora dos números do painel. */
export async function definirContaDaCasa(
  empresaId: string,
  daCasa: boolean
): Promise<ResultadoAdmin> {
  try {
    if (!empresaId) return { error: "Conta inválida." };
    await definirContaDaCasaDb(empresaId, daCasa);
    revalidarPainel();
    revalidatePath("/admin/suporte");
    revalidatePath(`/admin/contas/${empresaId}`);
    return { ok: true };
  } catch (e) {
    console.error("[eorganizei:admin] definirContaDaCasa:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

/**
 * Quem está no sistema agora, para a tela Contas se atualizar sozinha.
 * Null quando a leitura falha: a tela mantém o que já mostrava, em vez de
 * apagar todo mundo para offline.
 */
export async function agoraDasContas(): Promise<Record<string, AgoraDaConta> | null> {
  try {
    return await getAgoraDasContas();
  } catch (e) {
    console.error("[eorganizei:admin] agoraDasContas:", e instanceof Error ? e.message.slice(0, 120) : e);
    return null;
  }
}

// ------------------------------------------------------------------
// O painel repaginado (17/09/2026): ficha da conta, custos, caixa e
// ajustes. As funções de dados checam o dono e gravam a auditoria.
// ------------------------------------------------------------------

function revalidarPainel() {
  for (const p of [
    "/admin",
    "/admin/contas",
    "/admin/ativacao",
    "/admin/receita",
    "/admin/sistema",
    "/admin/auditoria",
    "/admin/ajustes",
  ]) {
    revalidatePath(p);
  }
}

export async function prorrogarTeste(
  _prev: ResultadoAdmin & { novoFim?: string },
  formData: FormData
): Promise<ResultadoAdmin & { novoFim?: string }> {
  try {
    const empresaId = String(formData.get("empresa_id") ?? "");
    const dias = Number(String(formData.get("dias") ?? "").replace(/\D/g, ""));
    const motivo = String(formData.get("motivo") ?? "");
    if (!empresaId) return { error: "Conta inválida." };
    const { novoFim } = await prorrogarTesteDb(empresaId, dias, motivo);
    revalidarPainel();
    revalidatePath(`/admin/contas/${empresaId}`);
    return { ok: true, novoFim };
  } catch (e) {
    console.error("[eorganizei:admin] prorrogarTeste:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível prorrogar." };
  }
}

export async function salvarNota(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const empresaId = String(formData.get("empresa_id") ?? "");
    if (!empresaId) return { error: "Conta inválida." };
    await salvarNotaDb(empresaId, String(formData.get("texto") ?? ""));
    revalidatePath(`/admin/contas/${empresaId}`);
    revalidatePath("/admin/auditoria");
    return { ok: true };
  } catch (e) {
    console.error("[eorganizei:admin] salvarNota:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar a nota." };
  }
}

export async function salvarCusto(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const valor = desmascararDinheiro(String(formData.get("valor") ?? ""));
    if (valor === null) return { error: "Informe o valor." };
    await salvarCustoDb({
      mes: String(formData.get("mes") ?? ""),
      servico: String(formData.get("servico") ?? ""),
      categoria: String(formData.get("categoria") ?? ""),
      valor,
      recorrente: formData.get("recorrente") === "1",
      pago: formData.get("pago") === "1",
      nota: String(formData.get("nota") ?? "") || null,
    });
    revalidarPainel();
    return { ok: true };
  } catch (e) {
    console.error("[eorganizei:admin] salvarCusto:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível lançar o custo." };
  }
}

export async function apagarCusto(id: string): Promise<ResultadoAdmin> {
  try {
    if (!id) return { error: "Custo inválido." };
    await apagarCustoDb(id);
    revalidarPainel();
    return { ok: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Não foi possível apagar." };
  }
}

export async function marcarCustoPago(id: string, pago: boolean): Promise<ResultadoAdmin> {
  try {
    if (!id) return { error: "Custo inválido." };
    await marcarCustoPagoDb(id, pago);
    revalidarPainel();
    return { ok: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

export async function copiarRecorrentes(mes: string): Promise<ResultadoAdmin & { copiados?: number }> {
  try {
    const { copiados } = await copiarRecorrentesDb(mes);
    revalidarPainel();
    return { ok: true, copiados };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Não foi possível copiar." };
  }
}

export async function salvarSaldo(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const bruto = String(formData.get("valor") ?? "").trim();
    const negativo = bruto.startsWith("-");
    const valor = desmascararDinheiro(bruto.replace(/^-/, ""));
    if (valor === null) return { error: "Informe o saldo." };
    await salvarSaldoDb(
      String(formData.get("dia") ?? ""),
      negativo ? -valor : valor,
      String(formData.get("nota") ?? "") || null
    );
    revalidarPainel();
    return { ok: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Não foi possível salvar o saldo." };
  }
}

export async function salvarAjustes(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const numero = (campo: string): number | null => {
      const t = String(formData.get(campo) ?? "").trim().replace(",", ".");
      if (!t) return null;
      const n = Number(t);
      if (!Number.isFinite(n)) throw new Error("Use só números nos ajustes.");
      return n;
    };
    await salvarAjustesDb({
      aliquotaImposto: numero("aliquota_imposto"),
      supabaseBancoMb: numero("supabase_banco_mb"),
      supabaseArquivosMb: numero("supabase_arquivos_mb"),
      resendEmailsMes: numero("resend_emails_mes"),
    });
    revalidarPainel();
    return { ok: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Não foi possível salvar os ajustes." };
  }
}

/* ------------------------------------------------------------------ */
/* O e-mail escrito à mão, da ficha da conta (22/09/2026)              */
/* ------------------------------------------------------------------ */

function emailDoFormulario(formData: FormData): EmailDoPainel {
  return {
    assunto: String(formData.get("assunto") ?? ""),
    titulo: String(formData.get("titulo") ?? ""),
    texto: String(formData.get("texto") ?? ""),
    destaqueRotulo: String(formData.get("destaque_rotulo") ?? ""),
    destaqueValor: String(formData.get("destaque_valor") ?? ""),
    botaoTexto: String(formData.get("botao_texto") ?? ""),
    botaoCaminho: String(formData.get("botao_caminho") ?? ""),
  };
}

/** A prévia: o mesmo HTML que sairia, sem mandar nada. */
export async function preverEmailDaConta(
  _prev: ResultadoAdmin & { html?: string; para?: string; assunto?: string },
  formData: FormData
): Promise<ResultadoAdmin & { html?: string; para?: string; assunto?: string }> {
  try {
    const empresaId = String(formData.get("empresa_id") ?? "");
    if (!empresaId) return { error: "Conta inválida." };
    const previa = await previaEmailDaContaDb(empresaId, emailDoFormulario(formData));
    return { ok: true, ...previa };
  } catch (e) {
    console.error("[eorganizei:admin] preverEmailDaConta:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível montar a prévia." };
  }
}

export async function enviarEmailDaConta(
  _prev: ResultadoAdmin & { para?: string },
  formData: FormData
): Promise<ResultadoAdmin & { para?: string }> {
  try {
    const empresaId = String(formData.get("empresa_id") ?? "");
    if (!empresaId) return { error: "Conta inválida." };
    const { para } = await enviarEmailDaContaDb(empresaId, emailDoFormulario(formData));
    revalidatePath(`/admin/contas/${empresaId}`);
    revalidatePath("/admin/auditoria");
    return { ok: true, para };
  } catch (e) {
    console.error("[eorganizei:admin] enviarEmailDaConta:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível enviar." };
  }
}

/* ------------------------------------------------------------------ */
/* Os preços (22/09/2026)                                              */
/* ------------------------------------------------------------------ */

/** "49,90" ou "49.90" viram 49.9; vazio vira null (sem limite). */
function numeroOuNulo(v: FormDataEntryValue | null): number | null {
  const t = String(v ?? "").trim();
  if (!t) return null;
  const n = Number(t.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

export async function salvarPlano(_prev: ResultadoAdmin, formData: FormData): Promise<ResultadoAdmin> {
  try {
    const codigo = String(formData.get("codigo") ?? "");
    const valor = numeroOuNulo(formData.get("valor_mensal"));
    if (valor === null) return { error: "Escreva o preço do plano." };
    await salvarPlanoDb(codigo, {
      nome: String(formData.get("nome") ?? ""),
      valorMensal: valor,
      eventosEmAndamento: numeroOuNulo(formData.get("eventos")),
      logins: numeroOuNulo(formData.get("logins")),
      ativo: formData.get("ativo") === "on",
    });
    revalidarPrecos();
    return { ok: true };
  } catch (e) {
    console.error("[eorganizei:admin] salvarPlano:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar o plano." };
  }
}

export async function salvarDegrau(_prev: ResultadoAdmin, formData: FormData): Promise<ResultadoAdmin> {
  try {
    const valor = numeroOuNulo(formData.get("valor_mensal"));
    const meses = numeroOuNulo(formData.get("meses"));
    if (valor === null) return { error: "Escreva o valor do degrau." };
    if (meses === null) return { error: "Escreva por quantos meses o degrau vale." };
    await salvarDegrauDb(String(formData.get("codigo") ?? ""), Number(formData.get("ordem") ?? 0), {
      valorMensal: valor,
      meses,
      ativo: formData.get("ativo") === "on",
    });
    revalidarPrecos();
    return { ok: true };
  } catch (e) {
    console.error("[eorganizei:admin] salvarDegrau:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar o degrau." };
  }
}

/** Onde o preço aparece: a vitrine, a tela de assinatura e o painel. */
function revalidarPrecos() {
  revalidatePath("/planos");
  revalidatePath("/assinatura");
  revalidatePath("/criar-conta");
  revalidatePath("/admin/ajustes");
  revalidarPainel();
}

/** Quem parou no cartão (169): ele marca que já chamou a pessoa, ou desfaz. */
export async function marcarContatado(id: string, falou: boolean): Promise<ResultadoAdmin> {
  try {
    if (!id) return { error: "Cadastro inválido." };
    await marcarContatadoDb(id, falou);
    revalidatePath("/admin");
    return { ok: true };
  } catch (e) {
    console.error("[eorganizei:admin] marcarContatado:", e instanceof Error ? e.message : e);
    return { error: e instanceof Error ? e.message : "Não foi possível marcar." };
  }
}

// ------------------------------------------------------------------
// A revisão dos sites (185/186): aprovar, recusar, tirar do ar
// ------------------------------------------------------------------

export async function decidirSite(
  eventId: string,
  aprovar: boolean,
  motivo: string | null,
  versao: number
): Promise<ResultadoAdmin> {
  const m = (motivo ?? "").trim();
  if (!aprovar && !m) return { error: "Diga o motivo da recusa — a família lê." };
  if (m.length > 300) return { error: "O motivo passa de 300 caracteres." };
  const r = await decidirSiteDb(eventId, aprovar, aprovar ? null : m, versao);
  if ("error" in r) return { error: r.error };
  revalidatePath("/admin/sites");
  revalidatePath(`/admin/sites/${eventId}`);
  return { ok: true };
}

export async function tirarSiteDoAr(eventId: string, motivo: string): Promise<ResultadoAdmin> {
  const m = motivo.trim();
  if (!m) return { error: "Diga o motivo — a família lê." };
  if (m.length > 300) return { error: "O motivo passa de 300 caracteres." };
  const r = await tirarSiteDoArDb(eventId, m);
  if ("error" in r) return { error: r.error };
  revalidatePath("/admin/sites");
  revalidatePath(`/admin/sites/${eventId}`);
  return { ok: true };
}

// ------------------------------------------------------------------
// Logins (02/10/2026): trocar o e-mail, link de nova senha, confirmar o
// e-mail, apagar cadastro de festa pendente. Uma action só, pelo campo
// "acao" do formulário; o gate e a auditoria moram em admin-logins.
// ------------------------------------------------------------------

export type ResultadoDoLogin = ResultadoAdmin & {
  feito?: string;
  /** o e-mail novo já é de outro login: a tela leva até ele */
  conflito?: { id: string; email: string };
};

export async function agirNoLogin(_prev: ResultadoDoLogin, formData: FormData): Promise<ResultadoDoLogin> {
  const acao = String(formData.get("acao") ?? "");
  const userId = String(formData.get("user_id") ?? "");
  const motivo = String(formData.get("motivo") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(userId)) return { error: "Login inválido." };
  try {
    let feito = "";
    if (acao === "trocar_email") {
      const r = await trocarEmailDoLoginDb(
        userId,
        String(formData.get("email") ?? ""),
        String(formData.get("confirmacao") ?? ""),
        motivo
      );
      if (r.conflito) {
        return { error: "Esse e-mail já é o login de outra conta. Troque aquele primeiro.", conflito: r.conflito };
      }
      feito = r.refeitas
        ? `O login já usa ${r.novo}: as cópias do e-mail foram refeitas.` + (r.aviso ? ` ${r.aviso}` : "")
        : `E-mail trocado para ${r.novo}. Quem estava dentro precisa entrar de novo, com o e-mail novo; a senha não mudou.` +
          (r.aviso ? ` ${r.aviso}` : "");
    } else if (acao === "link_de_senha") {
      await mandarLinkDeSenhaDb(userId, motivo);
      feito = "Link para criar senha nova enviado para o e-mail do login.";
    } else if (acao === "reenviar_confirmacao") {
      await reenviarConfirmacaoDb(userId, motivo);
      feito = "Link de confirmação enviado para o e-mail do login.";
    } else if (acao === "confirmar") {
      await confirmarEmailDoLoginDb(userId, motivo);
      feito = "E-mail confirmado sem o link.";
    } else if (acao === "encerrar_sessoes") {
      const n = await encerrarSessoesDb(userId, motivo);
      feito = n === 1 ? "1 sessão encerrada." : `${n} sessões encerradas.`;
    } else if (acao === "apagar_pendente") {
      await apagarCadastroPendenteDb(userId, motivo);
      feito = "Cadastro pendente apagado.";
    } else {
      return { error: "Ação desconhecida." };
    }
    // sem revalidatePath: a lista recarregada trocaria (ou sumiria com) o
    // cartão e levaria a mensagem junto; a tela recarrega no "fechar"
    return { ok: true, feito };
  } catch (e) {
    console.error("[eorganizei:admin] login:", acao, e instanceof Error ? e.message.slice(0, 120) : "erro");
    return { error: e instanceof Error ? e.message : "Não foi possível agora." };
  }
}

/**
 * A IA que trabalha (220, 21/10/2026): ligar, liberar para todos e as
 * cotas por plano. Vale na próxima ação de cada conta.
 */
export async function salvarAjustesDaIa(_prev: ResultadoAdmin, formData: FormData): Promise<ResultadoAdmin> {
  try {
    const num = (campo: string) => {
      const n = Number(formData.get(campo));
      if (!Number.isInteger(n) || n < 0 || n > 100000) throw new Error("As cotas são números inteiros de 0 a 100.000.");
      return n;
    };
    await salvarAjustesDaIaDb({
      ligada: formData.get("ligada") === "on",
      paraTodos: formData.get("para_todos") === "on",
      cotaEssencial: num("cota_essencial"),
      cotaProfissional: num("cota_profissional"),
      cotaMaster: num("cota_master"),
      audioMinEssencial: num("audio_min_essencial"),
      audioMinProfissional: num("audio_min_profissional"),
      audioMinMaster: num("audio_min_master"),
    });
    revalidarPainel();
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error("[eorganizei:admin] salvarAjustesDaIa:", e instanceof Error ? e.message.slice(0, 120) : "erro");
    return { error: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

/**
 * A paleta do sistema (218, 19/10/2026): o dono troca a cor do app pelo
 * painel. Vale na próxima tela que cada pessoa abrir.
 */
export async function salvarPaletaDoSistema(
  _prev: ResultadoAdmin,
  formData: FormData
): Promise<ResultadoAdmin> {
  try {
    const paleta = String(formData.get("paleta") ?? "");
    if (!PALETAS.some((p) => p.chave === paleta)) return { error: "Escolha uma das paletas." };
    await salvarPaletaDoSistemaDb(paleta);
    revalidarPainel();
    revalidatePath("/", "layout");
    return { ok: true };
  } catch (e) {
    console.error("[vela:admin] salvarPaletaDoSistema:", e);
    return { error: e instanceof Error ? e.message : "Não foi possível salvar." };
  }
}

/** O pedido de exclusão da conta (222): o dono marca quando terminou. */
export async function marcarExclusaoAtendida(id: string): Promise<ResultadoAdmin> {
  try {
    await marcarExclusaoAtendidaDb(id);
    revalidatePath("/admin/logins");
    return { ok: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Não foi possível agora." };
  }
}
