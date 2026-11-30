import { soCampanha } from "@/lib/parametros-de-campanha";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { sessaoVencidaPorNaoLembrar } from "@/lib/lembrar-sessao";

type CookieToSet = { name: string; value: string; options: CookieOptions };

/**
 * Tudo que se alcança sem sessão.
 *
 * Havia DUAS listas neste arquivo — uma para o caso de o Supabase não
 * estar configurado e outra para o caso normal — e elas já tinham
 * divergido: /api/cron/ estava só na segunda. Uma rota nova esquecida na
 * lista errada vira 302 para /login numa página que deveria abrir no
 * celular do fornecedor, no dia do evento.
 *
 * O hash É a credencial nestas rotas: quem tem o link entra, e a RPC do
 * outro lado devolve só a fatia dele.
 */
const ROTAS_PUBLICAS: ((p: string) => boolean)[] = [
  // A raiz decide sozinha para onde mandar (login ou painel) — e precisa
  // rodar para isso. Sem esta linha, um link de confirmação que o
  // Supabase mandou para "/?code=…" (o Site URL, quando o destino pedido
  // não está na lista de permitidas) era rebatido para /login AQUI, com
  // o code jogado fora, antes de a página ter a chance de encaminhá-lo
  // para /auth/confirm. Para quem chega sem sessão e sem code, o
  // resultado é o mesmo de antes: /login.
  (p) => p === "/",
  (p) => p.startsWith("/login"),
  // a porta do aplicativo (29/11/2026): as três entradas, antes de haver sessão
  (p) => p === "/app",
  // a conta no app: sem sessão, a própria página devolve às três entradas
  (p) => p === "/app/conta",
  // o pedido de exclusão da conta, exigido pelo Google Play: sem sessão, a
  // página explica e leva ao login; com sessão, grava o pedido
  (p) => p === "/excluir-conta",
  // o apelido da porta da equipe — só encaminha para /login?entrar=equipe
  (p) => p === "/equipe",
  // roteiro do fornecedor: /eventos/{id}/roteiro/publico/{hash}
  (p) => new RegExp("^/eventos/[^/]+/roteiro/publico/").test(p),
  (p) => p.startsWith("/confirmacao/"),
  // convite de agendamento (Secretário): o fornecedor escolhe o horário
  (p) => p.startsWith("/agendar/"),
  // política de privacidade — pública, exigida pela Meta
  (p) => p === "/privacidade",
  // termos de uso — o link da caixinha de aceite abre ANTES de haver conta
  (p) => p === "/termos",
  // os planos lado a lado — a pessoa escolhe ANTES de ter conta
  (p) => p === "/planos",
  // o site navegável (27/09/2026): uma página por tipo de evento e uma
  // por funcionalidade
  (p) => p.startsWith("/para/"),
  (p) => p.startsWith("/funcionalidades/"),
  // parcerias (183): a página de candidatura e o link próprio de cada parceira
  (p) => p === "/parceiras",
  (p) => p.startsWith("/p/"),
  // o catálogo vivo (195): os portais e os modelos de exemplo, para quem
  // chega do Instagram; /conhecer/entrar/<tipo> leva ao portal do exemplo
  (p) => p === "/conhecer" || p.startsWith("/conhecer/"),
  // o teste de sete dias (154): quatro campos, sem cartão e sem conta
  (p) => p === "/criar-conta",
  // a página de preços, com o menu que leva a ela
  (p) => p === "/precos",
  // o checkout de quem chega do anúncio: a conta nasce junto com a
  // cobrança, então esta tela existe para quem ainda não tem sessão
  (p) => p === "/comecar",
  // orçamento na mão da cliente (aprova ou recusa)
  (p) => p.startsWith("/orcamento/"),
  // o aceite da proposta, registrado pelo servidor (o hash é a credencial)
  (p) => p.startsWith("/api/orcamento/"),
  // verificação pública do termo de aceite: /aceite/<recibo>?v=<hash>
  (p) => p.startsWith("/aceite/"),
  // as rotas de cron se protegem sozinhas com Bearer CRON_SECRET
  (p) => p.startsWith("/api/cron/"),
  // o banco avisa que a fila do Google Agenda tem coisa (pg_net, 168);
  // a rota se protege com o segredo que só o banco conhece
  (p) => p === "/api/google/fila",
  // o banco avisa que um aviso do sino tem celular para receber (pg_net,
  // 223); a rota se protege com o segredo que só o banco conhece
  (p) => p === "/api/push/enviar",
  // "não quero mais receber": o link do rodapé dos e-mails é clicado de
  // dentro da caixa de entrada, sem sessão nenhuma. A rota se protege com
  // a assinatura (HMAC) do id que vem na URL.
  (p) => p === "/api/email/sair",
  // cadastro do convidado pelo link do evento
  (p) => p.startsWith("/api/rsvp/"),
  // as fotos do álbum do convite (token assinado emitido pela rota)
  (p) => p.startsWith("/api/album/"),
  // Portal da Cliente: a porta é pública; o resto exige sessão
  (p) => p.startsWith("/portal/entrar"),
  // a conta da família (187): a outra metade da porta
  (p) => p.startsWith("/portal/criar-conta"),
  // o convite da família para a cerimonialista (188): o link é a credencial
  (p) => p.startsWith("/convite-cerimonialista/"),
  // callback do OTP: roda ANTES de existir sessão
  (p) => p.startsWith("/auth/confirm"),
  // a tela de senha nova — a sessão nasce em /auth/confirm e o formulário
  // recusa sozinho quando não há
  (p) => p.startsWith("/nova-senha"),
  // confirmação de presença do convidado
  (p) => p.startsWith("/confirmar/"),
  // o destino do QR do convidado: mostra o código de entrada e nada mais
  (p) => p.startsWith("/entrada/"),
  // a página pública da cerimonialista e o formulário dela (165): sem
  // credencial na URL; o banco só devolve página publicada, e o pedido é
  // gravado pelo servidor, depois dos freios da rota
  (p) => p.startsWith("/cerimonialista/"),
  (p) => p.startsWith("/api/pagina/"),
  // o site do casamento pelo endereço bonito (/c/ana-e-bruno)
  (p) => p.startsWith("/c/"),
  // o convite animado: o exemplo de cada modelo e a prévia que o portal
  // abre num iframe (os dados da noiva chegam por postMessage, nunca na URL)
  (p) => p.startsWith("/convites/"),
  // a lista de presentes: o convidado gera o Pix e espera ele cair, sem
  // sessão; o preço e o recebedor saem do banco, nunca do navegador
  (p) => p.startsWith("/api/presentes/"),
  // o manifesto do aplicativo (só marca e ícones): toda página pede, e o
  // convidado sem sessão recebia a tela de login no lugar dele
  (p) => p === "/manifest.webmanifest",
  // guia de estilo na mão do fornecedor
  (p) => p.startsWith("/guia/"),
  // Central de Solicitações na mão do fornecedor
  (p) => p.startsWith("/fornecedor/"),
  (p) => p.startsWith("/api/fornecedor/"),
  // o posto da recepção (check-in por QR) e a rota que ele chama; o hash
  // do posto é a credencial e o banco decide se ele ainda vale
  (p) => p.startsWith("/recepcao/"),
  // a escala de cada pessoa da equipe do dia (171): o hash é a credencial
  (p) => p.startsWith("/escala/"),
  (p) => p.startsWith("/api/recepcao/"),
];

function ehPublica(pathname: string): boolean {
  return ROTAS_PUBLICAS.some((casa) => casa(pathname));
}

/**
 * O caminho pedido, repassado ao servidor num cabeçalho.
 *
 * Layout no App Router não sabe qual rota está renderizando, e a trava da
 * assinatura precisa saber: sem isso ela mandaria para /assinatura a
 * própria /assinatura, em laço infinito.
 *
 * Os cabeçalhos são copiados NA HORA da chamada, e não uma vez no topo,
 * porque `request.cookies.set` (que o Supabase usa para renovar a sessão)
 * mexe no cabeçalho de cookie do request: copiar antes congelaria a
 * sessão velha e derrubaria o login na navegação seguinte.
 */
function comCaminho(request: NextRequest) {
  const cabecalhos = new Headers(request.headers);
  cabecalhos.set("x-caminho", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: cabecalhos } });
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = comCaminho(request);

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Supabase ainda não configurado (.env.local ausente): manda tudo
  // para /login, que exibe as instruções de configuração.
  if (!supabaseUrl || !supabaseKey) {
    if (ehPublica(request.nextUrl.pathname)) {
      return supabaseResponse;
    }
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: CookieToSet[]) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = comCaminho(request);
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // IMPORTANTE: não colocar lógica entre createServerClient e getUser,
  // senão a sessão pode não ser renovada corretamente.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  // "Lembrar de mim" desmarcado e o navegador foi fechado: a sessão
  // acaba aqui (lembrar-sessao.ts). Os cookies que o signOut apaga vão
  // junto no redirect — sem eles, a sessão velha voltaria no próximo
  // pedido. /auth/confirm fica de fora: é lá que a entrada nova nasce.
  if (
    user &&
    !pathname.startsWith("/auth/confirm") &&
    sessaoVencidaPorNaoLembrar((nome) => request.cookies.get(nome)?.value)
  ) {
    await supabase.auth.signOut({ scope: "local" });
    const url = request.nextUrl.clone();
    url.search = "";
    url.pathname =
      pathname.startsWith("/portal") || user.app_metadata?.portal === true ? "/portal/entrar" : "/login";
    const resposta = NextResponse.redirect(url);
    supabaseResponse.cookies.getAll().forEach((c) => resposta.cookies.set(c));
    return resposta;
  }

  if (!user && !ehPublica(pathname)) {
    const url = request.nextUrl.clone();
    // A cliente que abre um link do portal sem sessão volta para a porta
    // dela, não para o login da cerimonialista.
    const paraOPortal = pathname.startsWith("/portal");
    url.pathname = paraOPortal ? "/portal/entrar" : "/login";
    // Guarda para onde ela ia: quem clica no botão de um e-mail ("Abrir o
    // meu evento") e está deslogada entrava e caía no dashboard, sem
    // relação com o que clicou. O login devolve ao destino.
    url.search = "";
    if (!paraOPortal && pathname !== "/") {
      url.searchParams.set("next", pathname + request.nextUrl.search);
    }
    // na porta do portal, os parâmetros de CAMPANHA seguem junto (fbclid,
    // utm_…): é lá que o pixel lê — e só eles (06/10/2026)
    if (paraOPortal) url.search = soCampanha(request.nextUrl.searchParams);
    return NextResponse.redirect(url);
  }

  // Quatro destas rotas voltam aqui embaixo por outro motivo: não é
  // "quem entra sem sessão", é para onde vai quem JÁ tem uma.
  const isLoginPage = pathname.startsWith("/login");
  const isPortalEntrar =
    pathname.startsWith("/portal/entrar") || pathname.startsWith("/portal/criar-conta");
  const isAuthConfirm = pathname.startsWith("/auth/confirm");
  // /c/ junto: a noiva LOGADA no portal abre o próprio site do casamento
  // pelos dois endereços — sem isto seria expulsa para /portal.
  // /api/documento/ também: o contrato de prestação abre pelo portal, e a
  // RLS de evento_documento é quem decide se ela vê aquele arquivo (o
  // termo de aceite a RLS do portal não entrega).
  // /api/trilha: a busca de músicas da trilha da noite (portal v2, 180) é
  // chamada pela família — a rota exige sessão e não lê banco nenhum.
  // /api/google/conectar e /retorno: a noiva que abriu a conta sozinha
  // (04/10/2026) liga a Agenda do Google pela mesma porta da
  // cerimonialista — as rotas exigem sessão E cargo na empresa (meu_cargo),
  // que só a dona da conta de família tem; a /api/google/fila fica fora.
  const isPublicConfirmar =
    pathname.startsWith("/confirmar/") ||
    pathname.startsWith("/c/") ||
    pathname.startsWith("/convites/") ||
    pathname.startsWith("/api/presentes/") ||
    pathname.startsWith("/api/documento/") ||
    pathname.startsWith("/api/trilha") ||
    // a família também pede a exclusão da própria conta (Google Play)
    pathname === "/excluir-conta" ||
    pathname === "/api/google/conectar" ||
    pathname === "/api/google/retorno";

  // ------------------------------------------------------------------
  // As duas casas do sistema não se misturam.
  //
  // A marca de portal vive em app_metadata (posta pelo servidor na criação
  // do acesso), justamente porque user_metadata é editável pela própria
  // usuária — ela poderia remover a marca e cair no app profissional.
  // ------------------------------------------------------------------
  const ehPortal = user?.app_metadata?.portal === true;
  const emPortal = pathname.startsWith("/portal");

  if (user && ehPortal) {
    // Senha provisória não navega: troca primeiro.
    const precisaTrocarSenha = user.app_metadata?.senha_provisoria === true;
    const emTrocaDeSenha =
      pathname.startsWith("/portal/primeiro-acesso") ||
      pathname.startsWith("/portal/redefinir");

    if (precisaTrocarSenha && !emTrocaDeSenha && !isAuthConfirm) {
      const url = request.nextUrl.clone();
      url.pathname = "/portal/primeiro-acesso";
      return NextResponse.redirect(url);
    }
    if (!emPortal && !isAuthConfirm && !isPublicConfirmar) {
      const url = request.nextUrl.clone();
      url.pathname = "/portal";
      return NextResponse.redirect(url);
    }
  }

  // O convite da família (188): ela abriu o link sem sessão, entrou ou
  // criou a conta, e caiu na agenda. A primeira tela da agenda devolve
  // para o convite, uma vez só (o cookie é apagado aqui).
  const convite = request.cookies.get("eorg_convite")?.value;
  if (user && !ehPortal && convite && /^[0-9a-f]{64}$/.test(convite) && pathname.startsWith("/eventos")) {
    const url = request.nextUrl.clone();
    url.search = "";
    url.pathname = `/convite-cerimonialista/${convite}`;
    const resposta = NextResponse.redirect(url);
    resposta.cookies.set("eorg_convite", "", { path: "/", maxAge: 0 });
    return resposta;
  }

  // Quem NÃO é do portal (equipe) pode abrir /portal: um e-mail é uma
  // conta só no Supabase, então a mesma pessoa pode ser da equipe e ter
  // vínculo de cliente num evento (a própria dona testando, ou uma
  // cerimonialista que vai se casar). Quem decide é o vínculo, não a
  // marca — e essa checagem exige banco, então mora no layout do portal,
  // não aqui: consultar em toda requisição sairia caro.

  if (user && isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = ehPortal ? "/portal" : "/eventos/dashboard";
    return NextResponse.redirect(url);
  }

  if (user && isPortalEntrar && ehPortal) {
    const url = request.nextUrl.clone();
    url.pathname = "/portal";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
