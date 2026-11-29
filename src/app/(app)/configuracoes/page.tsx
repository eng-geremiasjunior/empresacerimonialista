import Link from "next/link";
import { ConviteAutomatico } from "@/components/configuracoes/ConviteAutomatico";
import { createClient } from "@/lib/supabase/server";
import { ProfileSection } from "@/components/configuracoes/ProfileSection";
import { EmpresaSection } from "@/components/configuracoes/EmpresaSection";
import {
  RoteiroPadraoSection,
  type ItemRoteiroPadrao,
} from "@/components/configuracoes/RoteiroPadraoSection";
import { ExplicacoesSection } from "@/components/configuracoes/ExplicacoesSection";
import { GuiaSection } from "@/components/configuracoes/GuiaSection";
import { getEstadoDoGuia } from "@/lib/supabase/guia-vivo";
import { getExplicacoesLigadas } from "@/lib/supabase/explicacoes";
import { nomeTemplateLembrete, whatsappConfigurado } from "@/lib/whatsapp";
import { CalendarClock, FileSignature, Globe } from "lucide-react";
import { ContratoModeloForm } from "@/components/configuracoes/ContratoModeloForm";
import {
  GoogleAgendaSection,
  type ConexaoGoogleNaTela,
} from "@/components/configuracoes/GoogleAgendaSection";
import { googleConfigurado } from "@/lib/google/oauth";

export const dynamic = "force-dynamic";

// Perfil e empresa. O conteúdo das propostas (pacotes, textos, fotos,
// imagens) saiu daqui na 057: agora vive em /catalogo, separado por tipo
// de evento, porque um mesmo conjunto não servia para casamento e
// batizado ao mesmo tempo.
export default async function ConfiguracoesPage({
  searchParams,
}: {
  searchParams?: { google?: string; motivo?: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const email = user?.email ?? "";
  const meta = (user?.user_metadata ?? {}) as {
    avatar_url?: string | null;
  };

  // Nome e WhatsApp vêm de membros_equipe — fonte única, e a mesma que o
  // portal da cliente lê. O auth guarda só a foto.
  const { data: membro } = await supabase
    .from("membros_equipe")
    .select("nome, whatsapp, avisar_whatsapp")
    .eq("user_id", user?.id ?? "")
    .maybeSingle();

  const name = membro?.nome ?? "";
  const whatsapp = membro?.whatsapp ?? "";
  const avisarWhatsapp = membro?.avisar_whatsapp === true;
  const initials = (name || email).slice(0, 2).toUpperCase();

  const { data: cargoData } = await supabase.rpc("meu_cargo");
  const cargo = (cargoData as { empresa_id: string; cargo: string }[] | null)?.[0];
  const proprietaria = cargo?.cargo === "proprietaria";

  // Lida por função (159), não por `select` em membros_equipe: campo
  // desconhecido derruba a consulta INTEIRA no PostgREST, e a leitura
  // acima é a que traz nome e WhatsApp desta tela.
  const explicacoesLigadas = await getExplicacoesLigadas();
  // O guia do primeiro acesso (160). Null = sem guia; a secao nao aparece.
  const guia = await getEstadoDoGuia();

  // A conexão com o Google Agenda (168), pela função que devolve só o que
  // a tela mostra — a chave cifrada nunca sai do banco. Sem a 168 aplicada
  // (ou sem as chaves do Google no ambiente) a seção não aparece.
  const conexaoGoogle = await supabase.rpc("minha_conexao_google");
  const googleDisponivel = googleConfigurado() && !conexaoGoogle.error;
  const google = ((conexaoGoogle.data as ConexaoGoogleNaTela[] | null) ?? [])[0] ?? null;

  let empresa: {
    id: string;
    nome: string;
    logo_url: string | null;
  } | null = null;

  // O contrato modelo (163) em consulta própria: coluna que ainda não
  // existe derruba a consulta inteira no PostgREST, e a de cima é a que
  // traz o nome e a logo.
  let contratoModelo: { nome: string; em: string | null } | null = null;
  // 173: o convite automático para o portal (consulta própria — sem a
  // migração, a coluna não existe e a seção some)
  let conviteAutomatico: boolean | null = null;
  let contratoDisponivel = false;

  if (proprietaria && cargo) {
    const [{ data }, modelo] = await Promise.all([
      supabase
        .from("empresas")
        .select("id, nome, logo_url")
        .eq("id", cargo.empresa_id)
        .maybeSingle(),
      supabase
        .from("empresas")
        .select("contrato_modelo_nome, contrato_modelo_em")
        .eq("id", cargo.empresa_id)
        .maybeSingle(),
    ]);
    empresa = data;
    contratoDisponivel = !modelo.error;
    const conv = await supabase
      .from("empresas")
      .select("convidar_portal_no_aceite")
      .eq("id", cargo.empresa_id)
      .maybeSingle();
    if (!conv.error) {
      conviteAutomatico = (conv.data as { convidar_portal_no_aceite: boolean } | null)?.convidar_portal_no_aceite ?? true;
    }
    const m = modelo.data as { contrato_modelo_nome: string | null; contrato_modelo_em: string | null } | null;
    contratoModelo = m?.contrato_modelo_nome
      ? { nome: m.contrato_modelo_nome, em: m.contrato_modelo_em }
      : null;
  }

  // Os deslocamentos do roteiro (112). RLS: todos leem, só a
  // proprietária escreve — a seção só aparece para quem pode mexer.
  let roteiroPadrao: ItemRoteiroPadrao[] = [];
  if (proprietaria) {
    const { data } = await supabase
      .from("metodo_roteiro_item")
      .select("id, tipo_evento, titulo, offset_min, duracao_min, ordem")
      .order("ordem");
    roteiroPadrao = (
      (data ?? []) as {
        id: string;
        tipo_evento: string;
        titulo: string;
        offset_min: number;
        duracao_min: number | null;
        ordem: number;
      }[]
    ).map((i) => ({
      id: i.id,
      tipoEvento: i.tipo_evento,
      titulo: i.titulo,
      offsetMin: i.offset_min,
      duracaoMin: i.duracao_min,
      ordem: i.ordem,
    }));
  }


  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Configurações</h1>
        <p className="text-sm text-gray-500">
          Seu perfil e preferências da conta
        </p>
      </div>

      <ProfileSection
        initialAvatarUrl={meta.avatar_url ?? null}
        initialName={name}
        initialWhatsapp={whatsapp}
        initialAvisarWhatsapp={avisarWhatsapp}
        initialResumoEmail={(user?.user_metadata as { resumo_tarefas_email?: boolean } | null)?.resumo_tarefas_email !== false}
        // token E template: com o token no ambiente e nenhum template
        // criado na Meta, o interruptor aparecia habilitado e o aviso não
        // chegava — a frase honesta já estava escrita e nunca aparecia
        transporteWhatsappAtivo={
          whatsappConfigurado() && nomeTemplateLembrete() !== null
        }
        email={email}
        initials={initials}
      />

      {/* Preferência da PESSOA, e por isso vizinha do perfil — não da
          empresa. Quem desligou o "?" pela própria ficha só tem este
          caminho de volta. */}
      <ExplicacoesSection ligadas={explicacoesLigadas} />

      <GuiaSection
        dispensado={!!guia?.dispensadoEm}
        concluido={!!guia?.concluidoEm}
      />

      {empresa && (
        <EmpresaSection
          empresaId={empresa.id}
          empresaNome={empresa.nome}
          initialLogoUrl={empresa.logo_url}
        />
      )}

      {empresa && contratoDisponivel && (
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <FileSignature size={18} className="text-gray-400" />
            <div>
              <h2 className="text-sm font-semibold text-gray-900">
                Contrato de prestação de serviço
              </h2>
              <p className="text-xs text-gray-500">
                A cliente lê na proposta e recebe junto do termo assinado.
              </p>
            </div>
          </div>
          <ContratoModeloForm tipo={null} inicial={contratoModelo} />
        </section>
      )}

      {proprietaria && conviteAutomatico !== null && <ConviteAutomatico ligado={conviteAutomatico} />}

      {proprietaria && (
        <section className="rounded-xl border border-gray-200 bg-white px-6 py-5">
          <h2 className="text-sm font-semibold text-gray-900">Meu modelo de planejamento</h2>
          <p className="mt-0.5 text-xs text-gray-500">
            O planejamento com que cada evento nasce. Importe o checklist que você já usa.
          </p>
          <Link
            href="/configuracoes/modelo"
            className="mt-3 inline-block rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            Abrir meu modelo →
          </Link>
        </section>
      )}

      {proprietaria && <RoteiroPadraoSection itens={roteiroPadrao} />}

      {/* A grade completa (dias, slots, buffer, exceções) foi promovida
          para a Agenda de Fornecedores; aqui fica só o atalho. */}
      <section className="rounded-xl border border-gray-200 bg-white px-6 py-5">
        <h2 className="flex items-center gap-1.5 text-sm font-semibold text-gray-900">
          <CalendarClock size={15} className="text-gray-500" />
          Grade de horários
        </h2>
        <p className="mt-0.5 text-xs text-gray-500">
          Seus dias de atendimento a fornecedores, duração das reuniões e
          exceções agora vivem na Agenda de Fornecedores.
        </p>
        <Link
          href="/agenda?tab=grade"
          className="mt-3 inline-block rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
        >
          Abrir minha grade →
        </Link>
      </section>

      {googleDisponivel && (
        <GoogleAgendaSection
          conexao={google}
          aviso={searchParams?.google ?? null}
          motivo={searchParams?.motivo ?? null}
        />
      )}

      {proprietaria && (
        <section className="rounded-xl border border-gray-200 bg-white px-6 py-5">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-gray-900">
            <Globe size={15} className="text-gray-500" />
            Página profissional
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            O endereço para divulgar o seu trabalho. Quem pede orçamento por
            ela aparece em Gestão comercial.
          </p>
          <Link
            href="/orcamentos/pagina"
            className="mt-3 inline-block rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            Abrir a página →
          </Link>
        </section>
      )}

      {proprietaria && (
        <section className="rounded-xl border border-gray-200 bg-white px-6 py-5">
          <h2 className="text-sm font-semibold text-gray-900">
            Conteúdo das propostas
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Pacotes, textos, fotos e imagens agora ficam no Catálogo, separados
            por tipo de evento.
          </p>
          <Link
            href="/catalogo"
            className="mt-3 inline-block rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            Abrir o Catálogo →
          </Link>
        </section>
      )}

      {/* exigido pelo Google Play (29/11/2026): pedir a exclusão de dentro
          do app; texto miúdo, no fim, sem caixa */}
      <p className="px-1 pb-4 text-xs">
        <Link href="/excluir-conta" className="text-gray-400 hover:text-gray-600">
          Excluir a conta
        </Link>
      </p>
    </div>
  );
}
