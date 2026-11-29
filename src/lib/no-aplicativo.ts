// O aplicativo (29/11/2026). O app Android é uma casca sobre o
// eorganizei.com.br e se identifica acrescentando MARCA_DO_APP ao
// navegador (Capacitor, appendUserAgent). Dentro dele, nada é vendido:
// Google e Apple cobrariam 15–30% de qualquer plano assinado pelo app, e
// a política deles não deixa o app levar a pessoa a pagar fora. A
// assinatura continua só no site.
//
// Duas camadas, de propósito:
//   * o middleware manda as páginas de venda para /app/conta (a rede de
//     segurança: nenhum link esquecido chega a um preço ou a um cartão);
//   * o atributo data-app no <html> esconde os botões que levariam até lá
//     (classe .fora-do-app, em globals.css), posto por um script antes da
//     primeira pintura, sem tornar as páginas dinâmicas.

export const MARCA_DO_APP = "eorganizeiApp";

export function ehDoAplicativo(userAgent: string | null | undefined): boolean {
  return Boolean(userAgent && userAgent.includes(MARCA_DO_APP));
}

/** As páginas que vendem: no app, viram /app/conta. */
export function ehPaginaDeVenda(caminho: string): boolean {
  return (
    caminho === "/assinatura" ||
    caminho.startsWith("/assinatura/") ||
    caminho === "/planos" ||
    caminho === "/precos" ||
    caminho === "/comecar" ||
    caminho === "/criar-conta" ||
    caminho.startsWith("/p/") ||
    caminho === "/parceiras" ||
    caminho.startsWith("/para/") ||
    caminho.startsWith("/funcionalidades/") ||
    caminho === "/conhecer" ||
    caminho.startsWith("/conhecer/")
  );
}

/** O script do <head>: marca o <html> antes da primeira pintura. */
export const SCRIPT_DO_APLICATIVO = `try{if(navigator.userAgent.indexOf(${JSON.stringify(
  MARCA_DO_APP
)})>-1)document.documentElement.setAttribute("data-app","1")}catch(e){}`;

