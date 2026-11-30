"use client";

// A notificação no celular (223), do lado do app. Só faz alguma coisa
// dentro do aplicativo Android (a casca em aplicativo/ injeta a ponte
// window.Capacitor nas páginas do site); no navegador não faz nada.
//
// Com sessão ("registrar"): pede a permissão de notificação (Android 13+),
// registra o celular no Firebase e manda o endereço para o servidor. Tocar
// numa notificação abre o link do aviso.
// Sem sessão ("soltar"): o celular deixa de receber os avisos da conta de
// quem saiu.
//
// Sem dependência do pacote do Capacitor no site: a ponte nativa já está
// na página, e só três chamadas dela são usadas.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { registrarCelular, soltarCelular } from "./actions";

type Ponte = {
  isNativePlatform?: () => boolean;
  nativePromise: (plugin: string, metodo: string, opcoes?: object) => Promise<unknown>;
  addListener: (plugin: string, evento: string, cb: (dados: unknown) => void) => { remove: () => Promise<void> };
};

const CHAVE = "eorganizei:celular";
const PLUGIN = "PushNotifications";

function ponte(): Ponte | null {
  const c = (window as unknown as { Capacitor?: Ponte }).Capacitor;
  return c && typeof c.nativePromise === "function" && c.isNativePlatform?.() ? c : null;
}

function lembrar(token: string | null) {
  try {
    if (token) localStorage.setItem(CHAVE, token);
    else localStorage.removeItem(CHAVE);
  } catch {
    /* sem armazenamento, o servidor ainda troca o dono pelo token */
  }
}

function lembrado(): string | null {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

export function NotificacoesNoCelular({ modo }: { modo: "registrar" | "soltar" }) {
  const router = useRouter();

  useEffect(() => {
    const cap = ponte();
    if (!cap) return;

    if (modo === "soltar") {
      const token = lembrado();
      if (token) soltarCelular(token).then(() => lembrar(null)).catch(() => {});
      return;
    }

    const ouvintes: { remove: () => Promise<void> }[] = [];
    let ativo = true;

    (async () => {
      try {
        ouvintes.push(
          cap.addListener(PLUGIN, "registration", (dados) => {
            const token = (dados as { value?: string } | null)?.value;
            if (!ativo || !token) return;
            lembrar(token);
            registrarCelular(token).catch(() => {});
          }),
          cap.addListener(PLUGIN, "pushNotificationActionPerformed", (dados) => {
            const link = (dados as { notification?: { data?: { link?: string } } } | null)?.notification?.data?.link;
            if (link && link.startsWith("/")) router.push(link);
          })
        );
        // o canal que a notificação usa (o servidor manda "avisos")
        await cap
          .nativePromise(PLUGIN, "createChannel", {
            id: "avisos",
            name: "Avisos",
            description: "Tarefas, confirmações e respostas dos eventos",
            importance: 4,
            visibility: 1,
          })
          .catch(() => {});
        let estado = ((await cap.nativePromise(PLUGIN, "checkPermissions")) as { receive?: string })?.receive;
        if (estado === "prompt" || estado === "prompt-with-rationale") {
          estado = ((await cap.nativePromise(PLUGIN, "requestPermissions")) as { receive?: string })?.receive;
        }
        if (estado !== "granted" || !ativo) return;
        await cap.nativePromise(PLUGIN, "register");
      } catch {
        /* sem Firebase no aparelho: o sino continua entregando */
      }
    })();

    return () => {
      ativo = false;
      ouvintes.forEach((o) => o.remove().catch(() => {}));
    };
  }, [modo, router]);

  return null;
}
