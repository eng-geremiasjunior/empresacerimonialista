// A notificação no celular (223, 30/11/2026). SERVER-SIDE APENAS.
//
// O aviso nasce no sino (public.notifications); o gatilho da 223 chama
// /api/push/enviar com o id, e daqui o aviso sai pelo Firebase Cloud
// Messaging (API HTTP v1) para cada celular registrado da pessoa.
//
// A credencial é a conta de serviço do projeto Firebase "eorganizei-47c1a",
// numa variável de ambiente só (FIREBASE_SERVICE_ACCOUNT: o JSON inteiro,
// cru ou em base64). Sem ela, pushConfigurado() é false e nada quebra: o
// sino continua entregando.

import "server-only";
import { createSign } from "crypto";
import { createClient } from "@supabase/supabase-js";

type ContaDeServico = { project_id: string; client_email: string; private_key: string };

export function servicoPush() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
    global: { fetch: (i: RequestInfo | URL, x?: RequestInit) => fetch(i, { ...x, cache: "no-store" }) },
  });
}

function contaDeServico(): ContaDeServico | null {
  const cru = process.env.FIREBASE_SERVICE_ACCOUNT?.trim();
  if (!cru) return null;
  try {
    const json = cru.startsWith("{") ? cru : Buffer.from(cru, "base64").toString("utf8");
    const c = JSON.parse(json) as Partial<ContaDeServico>;
    if (!c.project_id || !c.client_email || !c.private_key) return null;
    return { project_id: c.project_id, client_email: c.client_email, private_key: c.private_key };
  } catch {
    return null;
  }
}

export function pushConfigurado(): boolean {
  return contaDeServico() !== null;
}

// O passe do Google dura 1 hora; a função fica quente entre avisos.
let passe: { valor: string; vence: number } | null = null;

function base64url(b: Buffer | string): string {
  return Buffer.from(b).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function passeDoGoogle(c: ContaDeServico): Promise<string> {
  const agora = Math.floor(Date.now() / 1000);
  if (passe && passe.vence > agora + 60) return passe.valor;
  const cabecalho = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const corpo = base64url(
    JSON.stringify({
      iss: c.client_email,
      scope: "https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      iat: agora,
      exp: agora + 3600,
    })
  );
  const assinador = createSign("RSA-SHA256");
  assinador.update(`${cabecalho}.${corpo}`);
  const assinatura = base64url(assinador.sign(c.private_key));
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    cache: "no-store",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${cabecalho}.${corpo}.${assinatura}`,
    }),
  });
  const j = (await r.json().catch(() => ({}))) as { access_token?: string; expires_in?: number; error?: string };
  if (!r.ok || !j.access_token) throw new Error(`passe do Google recusado: ${j.error ?? r.status}`);
  passe = { valor: j.access_token, vence: agora + (j.expires_in ?? 3600) };
  return passe.valor;
}

export type ResultadoPush = { enviados: number; removidos: number; falhas: number; pulou?: string };

/**
 * Manda o aviso (pelo id da linha do sino) para todos os celulares de quem
 * o recebeu. Endereço que o Firebase diz não existir mais (app
 * desinstalado, dados apagados) sai da tabela.
 */
export async function enviarAvisoAoCelular(notificacaoId: string): Promise<ResultadoPush> {
  const conta = contaDeServico();
  if (!conta) {
    // diz qual dos dois: a variável não existe neste deploy, ou existe e não é o JSON da chave
    const pulou = process.env.FIREBASE_SERVICE_ACCOUNT?.trim()
      ? "FIREBASE_SERVICE_ACCOUNT inválida (não é o JSON da conta de serviço)"
      : "FIREBASE_SERVICE_ACCOUNT ausente";
    return { enviados: 0, removidos: 0, falhas: 0, pulou };
  }

  const db = servicoPush();
  const { data: aviso } = await db
    .from("notifications")
    .select("id, cerimonialista_id, title, message, link")
    .eq("id", notificacaoId)
    .maybeSingle();
  const a = aviso as { id: string; cerimonialista_id: string; title: string; message: string; link: string | null } | null;
  if (!a) return { enviados: 0, removidos: 0, falhas: 0, pulou: "aviso não encontrado" };

  const { data: aparelhos } = await db.from("dispositivo_push").select("token").eq("user_id", a.cerimonialista_id);
  const tokens = ((aparelhos ?? []) as { token: string }[]).map((d) => d.token);
  if (tokens.length === 0) return { enviados: 0, removidos: 0, falhas: 0, pulou: "sem celular" };

  const valor = await passeDoGoogle(conta);
  // o link do sino é um caminho do site; o app abre nele ao tocar
  const link = a.link && a.link.startsWith("/") ? a.link : "/eventos/dashboard";
  const res: ResultadoPush = { enviados: 0, removidos: 0, falhas: 0 };

  await Promise.all(
    tokens.map(async (token) => {
      const r = await fetch(`https://fcm.googleapis.com/v1/projects/${conta.project_id}/messages:send`, {
        method: "POST",
        cache: "no-store",
        headers: { authorization: `Bearer ${valor}`, "content-type": "application/json" },
        body: JSON.stringify({
          message: {
            token,
            notification: { title: a.title.slice(0, 120), body: a.message.slice(0, 400) },
            data: { link, aviso: a.id },
            android: { priority: "high", notification: { channel_id: "avisos", tag: a.id } },
          },
        }),
      });
      if (r.ok) {
        res.enviados++;
        return;
      }
      const corpo = (await r.json().catch(() => ({}))) as {
        error?: { status?: string; details?: { errorCode?: string }[] };
      };
      const codigo = corpo.error?.details?.find((d) => d.errorCode)?.errorCode ?? corpo.error?.status ?? "";
      if (r.status === 404 || codigo === "UNREGISTERED" || codigo === "INVALID_ARGUMENT") {
        await db.from("dispositivo_push").delete().eq("token", token);
        res.removidos++;
      } else {
        res.falhas++;
      }
    })
  );
  return res;
}
