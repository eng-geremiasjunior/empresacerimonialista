"use server";

import { revalidatePath } from "next/cache";
import { desistirDaExclusaoDb, pedirExclusaoDb } from "@/lib/supabase/exclusao-da-conta";

export type ResultadoDaExclusao = { ok?: boolean; erro?: string };

export async function pedirExclusao(_prev: ResultadoDaExclusao, formData: FormData): Promise<ResultadoDaExclusao> {
  if (formData.get("entendi") !== "1") return { erro: "Marque que você entendeu o que é excluído." };
  const r = await pedirExclusaoDb(String(formData.get("motivo") ?? ""));
  if ("erro" in r) return { erro: r.erro };
  revalidatePath("/excluir-conta");
  return { ok: true };
}

export async function desistirDaExclusao(): Promise<ResultadoDaExclusao> {
  const r = await desistirDaExclusaoDb();
  if ("erro" in r) return { erro: r.erro };
  revalidatePath("/excluir-conta");
  return { ok: true };
}
