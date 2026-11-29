import "server-only";
import { headers } from "next/headers";
import { ehDoAplicativo } from "./no-aplicativo";

/** No servidor (só em páginas já dinâmicas): o pedido veio de dentro do app? */
export function noAplicativo(): boolean {
  return ehDoAplicativo(headers().get("user-agent"));
}
