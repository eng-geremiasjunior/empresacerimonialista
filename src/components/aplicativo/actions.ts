"use server";

// O celular da pessoa (223). Grava pela chave de serviço DEPOIS de conferir
// a sessão: o user_id sai do login, nunca do aparelho. O token do Firebase
// é o endereço do celular; o mesmo celular com outro login troca de dono.

import { createClient } from "@/lib/supabase/server";
import { servicoPush } from "@/lib/push";

function tokenValido(t: unknown): t is string {
  return typeof t === "string" && t.length >= 20 && t.length <= 4096 && /^[\w:.\-]+$/.test(t);
}

export async function registrarCelular(token: string): Promise<void> {
  if (!tokenValido(token)) return;
  const {
    data: { user },
  } = await createClient().auth.getUser();
  if (!user) return;
  await servicoPush()
    .from("dispositivo_push")
    .upsert(
      { token, user_id: user.id, plataforma: "android", visto_em: new Date().toISOString() },
      { onConflict: "token" }
    );
}

/** Saiu da conta: o celular para de receber os avisos dela. Saber o token é a prova de ser o aparelho. */
export async function soltarCelular(token: string): Promise<void> {
  if (!tokenValido(token)) return;
  await servicoPush().from("dispositivo_push").delete().eq("token", token);
}
