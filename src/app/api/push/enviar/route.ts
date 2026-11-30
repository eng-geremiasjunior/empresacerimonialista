// A notificação no celular (223): o gatilho do sino chama esta rota pelo
// pg_net com o id do aviso e o segredo que só o banco conhece. A rota
// confere o segredo contra push_ajuste e manda o aviso pelo Firebase.
//
// Pública no middleware SÓ por causa disso; sem o segredo é 401.

import { timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { enviarAvisoAoCelular, servicoPush } from "@/lib/push";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const maxDuration = 30;

function iguais(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: NextRequest) {
  const db = servicoPush();
  const { data } = await db.from("push_ajuste").select("segredo").eq("id", 1).maybeSingle();
  const esperado = (data as { segredo?: string } | null)?.segredo ?? "";
  const recebido = request.headers.get("x-eorg-push") ?? "";
  if (!esperado || !recebido || !iguais(recebido, esperado)) {
    return NextResponse.json({ error: "não autorizado" }, { status: 401 });
  }

  const corpo = (await request.json().catch(() => ({}))) as { id?: unknown };
  const id = typeof corpo.id === "string" && UUID.test(corpo.id) ? corpo.id : null;
  if (!id) return NextResponse.json({ error: "id inválido" }, { status: 400 });

  try {
    const r = await enviarAvisoAoCelular(id);
    return NextResponse.json({ ok: true, ...r });
  } catch (e) {
    const msg = (e instanceof Error ? e.message : String(e)).slice(0, 200);
    console.error("[eorganizei:push]", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
