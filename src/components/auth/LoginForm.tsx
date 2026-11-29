"use client";

// Formulário de login/cadastro — mesma lógica Supabase Auth de antes,
// visual novo (card, ícones nos campos, mostrar/ocultar senha).

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { contaCriada, guardarOrigemDoClique } from "@/lib/marketing";
import { recadoDaContaSuspensa } from "@/app/login/suspensa-actions";

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

export function LoginForm({
  erroInicial,
  criarConta = false,
  precoDeEntrada = null,
  quem = "dona",
  destino = null,
}: {
  /**
   * `?next=/eventos/123` — para onde ir DEPOIS de entrar.
   *
   * Quem clica no botão de um e-mail ("Abrir o meu evento") e está
   * deslogada caía no login e perdia o destino: entrava e via o
   * dashboard, sem nenhuma relação com o que tinha clicado. Só caminho
   * interno é aceito (tem de começar com uma barra e não pode ser "//",
   * que o navegador leria como outro domínio).
   */
  destino?: string | null;
  /** Vem do ?erro= da URL — /auth/confirm manda para cá quando o link do
   *  e-mail não serviu (expirou, já foi usado, ou foi aberto em outro
   *  aparelho). O portal já fazia isso; a área profissional chegava aqui
   *  muda, e quem clicou no link achava que o sistema não funcionava. */
  erroInicial?: string;
  /** `?criar=1` — abre direto no cadastro, para quem vem do anúncio. */
  criarConta?: boolean;
  /** "R$ 27,90", lido do catálogo pela página. Nunca escrito aqui. */
  precoDeEntrada?: string | null;
  /**
   * QUEM ESTÁ ENTRANDO (10/09/2026). Duas portas na mesma tela, no molde
   * que o dono trouxe do CREA: a cerimonialista que assina o sistema, e
   * a equipe dela.
   *
   * Não é separação de permissão — permissão já é o cargo em
   * membros_equipe, lido por meu_cargo(). O que muda é o que a tela
   * OFERECE. Na porta da equipe não existe "criar conta e assinar":
   * quem cria o acesso do funcionário é a proprietária, dentro do
   * sistema. Sem essa separação, um funcionário que caísse aqui podia
   * criar uma empresa nova por engano — e a partir daí trabalhar
   * sozinho, numa conta paralela, sem ver nenhum evento da chefe.
   *
   * O que NÃO muda: o e-mail e a senha são os mesmos (um único
   * auth.users), e a mensagem de erro é idêntica nas duas portas — a
   * aba não pode virar um jeito de descobrir quais contas existem.
   */
  quem?: "dona" | "equipe";
} = {}) {
  const router = useRouter();
  // Quem chega do anúncio vem para ASSINAR, não para entrar: o botão da
  // página de vendas manda `?criar=1` e a tela abre no cadastro. Sem
  // isso, o clique em "Começar por R$ 27,90" caía num formulário de
  // login — tela de quem já é cliente, na cara de quem nunca ouviu falar
  // da marca.
  // Na porta da equipe não existe cadastro: nem por `?criar=1`, que é o
  // parâmetro do anúncio e não tem o que fazer aqui.
  const daEquipe = quem === "equipe";
  const [mode, setMode] = useState<"login" | "signup">(
    criarConta && !daEquipe ? "signup" : "login"
  );
  const [negocio, setNegocio] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(
    erroInicial === "link"
      ? "Este link não funcionou — pode ter expirado, já ter sido usado, ou foi aberto em outro aparelho. Entre com e-mail e senha; se a conta ainda não foi confirmada, peça um link novo em “Esqueci minha senha”."
      : null
  );
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    const supabase = createClient();

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error?.code === "user_banned") {
        // a conta foi suspensa (ou encerrada por repetir outra): dizer qual
        // é a ativa em vez de "senha incorreta"
        const recado = await recadoDaContaSuspensa(email, password);
        setError(recado ?? "E-mail ou senha incorretos.");
        setLoading(false);
        return;
      }
      if (error) {
        setError(
          error.code === "email_not_confirmed"
            ? "Seu e-mail ainda não foi confirmado. Procure o link de confirmação na sua caixa de entrada."
            : "E-mail ou senha incorretos."
        );
        setLoading(false);
        return;
      }
      // a tela de planos abre uma vez depois de cada login (23/09/2026);
      // quem paga não a vê — o layout confere
      try {
        sessionStorage.setItem("eorg-planos-ao-entrar", "1");
      } catch {
        /* sem armazenamento: só não abre */
      }
      const paraOnde =
        destino && destino.startsWith("/") && !destino.startsWith("//")
          ? destino
          : "/eventos/dashboard";
      router.push(paraOnde);
      router.refresh();
    } else {
      // O nome do negócio vira o nome da empresa no provisionamento
      // (garantir_empresa_propria lê 'empresa'). Sem ele, toda conta nova
      // nasceria como "Minha Empresa" — e esse nome vai para a proposta
      // pública, o rodapé e o PDF que o casal recebe.
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          // 'empresa' vira o nome da empresa; 'name' vira o nome da PESSOA
          // no membros_equipe (o gatilho já lê essa chave). Sem ele, toda
          // conta nascia com a cerimonialista chamada "Proprietária" — e é
          // esse nome que a noiva lê no portal e no rodapé da proposta.
          data: { empresa: negocio.trim(), name: nome.trim() },
          // Sem isto o link de confirmação sai com o Site URL do projeto,
          // que aponta para localhost.
          // Não existe conta gratuita: quem acaba de se cadastrar cai no
          // checkout, não no painel. O painel só abre depois de assinar.
          emailRedirectTo: `${window.location.origin}/auth/confirm?next=/assinatura`,
        },
      });
      if (error) {
        // O ramo de login logo acima já traduz por código; este mostrava
        // meia frase em português e meia em inglês ("User already
        // registered") na PRIMEIRA tela do sistema.
        console.error("[vela:cadastro]", error);
        setError(
          error.code === "user_already_exists" || /already registered/i.test(error.message)
            ? "Já existe uma conta com este e-mail. Entre em vez de criar."
            : error.code === "validation_failed"
              ? "Confira o e-mail digitado."
              : error.code === "weak_password"
                ? "A senha precisa de pelo menos 6 caracteres."
                : "Não foi possível criar a conta agora. Tente de novo em alguns instantes."
        );
        setLoading(false);
        return;
      }
      // E-mail que JÁ tem conta. Com a confirmação ligada, o Supabase não
      // devolve erro nenhum (para não entregar a quem tenta adivinhar
      // quais e-mails existem): responde "sucesso" com um usuário de
      // fachada, sem sessão e com identities VAZIO — e não manda e-mail.
      // A tela lia isso como "conta criada, confira seu e-mail", e a
      // pessoa ficava esperando uma confirmação que nunca viria. Medido em
      // 06/09/2026: o dono testou com um e-mail que já era da equipe.
      if (data.user && (data.user.identities?.length ?? 0) === 0) {
        setError("Já existe uma conta com este e-mail. Entre em vez de criar — ou use “Esqueci minha senha”.");
        setMode("login");
        setLoading(false);
        return;
      }
      // A conversão que o anúncio otimiza. Dispara aqui, no ÚNICO ponto em
      // que a conta nasceu de verdade — depois do ramo de e-mail repetido
      // acima, que devolve sucesso sem criar nada. Não leva e-mail nem
      // nome: só o fato de ter acontecido.
      // a ordem importa: guardar a origem ANTES de disparar, e as duas
      // antes de navegar — depois do push a página some e o script junto
      guardarOrigemDoClique();
      contaCriada();

      if (data.session) {
        // O checkout é a próxima tela, e não o painel: o anúncio promete
        // R$ 27,90 e a promessa tem de encontrar o cartão aqui.
        router.push("/assinatura");
        router.refresh();
      } else {
        setInfo("Conta criada! Verifique seu e-mail para confirmar o cadastro.");
        setMode("login");
        setLoading(false);
      }
    }
  }

  async function handleForgotPassword() {
    setError(null);
    setInfo(null);
    if (!email) {
      setError("Preencha o campo de e-mail para recuperar a senha.");
      return;
    }
    const supabase = createClient();
    // Sem redirectTo o link cai no Site URL do projeto (localhost) e,
    // mesmo acertando, não havia tela para digitar a senha nova.
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/confirm?next=/nova-senha`,
    });
    setInfo(
      "Se este e-mail estiver cadastrado, você receberá um link para redefinir a senha."
    );
  }

  const isLogin = mode === "login";

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* As duas portas. São links de verdade, não estado de tela: assim o
          servidor já monta a porta certa, a equipe pode guardar o próprio
          endereço (/equipe) e voltar direto nele. No cadastro elas somem —
          ali não se está escolhendo por onde entrar. */}
      {isLogin && (
        <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50">
          {[
            { href: "/login", rotulo: "Sou a cerimonialista", desta: !daEquipe },
            { href: "/login?entrar=equipe", rotulo: "Sou da equipe", desta: daEquipe },
          ].map((p) => (
            <a
              key={p.href}
              href={p.href}
              aria-current={p.desta ? "page" : undefined}
              className={`px-4 py-3 text-center text-sm font-semibold transition-colors ${
                p.desta
                  ? "border-b-2 border-indigo-600 bg-white text-gray-900"
                  : "border-b-2 border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {p.rotulo}
            </a>
          ))}
        </div>
      )}

      <div className="p-8">
      <div className="flex flex-col items-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
          <Lock size={22} strokeWidth={1.75} />
        </span>
        <h2 className="mt-4 text-xl font-bold tracking-tight text-gray-900">
          {!isLogin
            ? "Crie sua conta"
            : daEquipe
              ? "Acesso da equipe"
              : "Bem-vinda de volta!"}
        </h2>
        {/* No cadastro a frase diz o PRÓXIMO PASSO, e o preço vem junto:
            quem clicou no anúncio precisa reconhecer aqui a oferta que
            leu lá. O valor é lido do catálogo pela página — não existe
            preço escrito nesta tela. */}
        <p className="mt-1 text-sm text-gray-500">
          {isLogin
            ? daEquipe
              ? "Entre com o e-mail e a senha que a proprietária cadastrou para você."
              : "Faça login para acessar sua conta."
            : precoDeEntrada
              ? `Primeiro passo: seus dados. Em seguida, o pagamento de ${precoDeEntrada} por mês.`
              : "Primeiro passo: seus dados. Em seguida, o pagamento."}
        </p>
      </div>

      {/* method="post" não é decoração: até o React hidratar, o submit é
          NATIVO, e o padrão do HTML é GET — a senha iria parar na barra de
          endereço, no histórico do navegador e no log de acesso. Com POST,
          o pior caso vira um 405 sem vazamento. */}
      <form onSubmit={handleSubmit} method="post" className="mt-7 space-y-4">
        {!isLogin && (
          <div>
            <label
              htmlFor="nome"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Seu nome
            </label>
            <div className="relative">
              <User
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="nome"
                type="text"
                required
                autoComplete="name"
                placeholder="Marina Alves"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className={inputClass}
              />
            </div>
            <p className="mt-1.5 text-xs text-gray-500">
              É como a cliente vê você no portal dela.
            </p>
          </div>
        )}

        {!isLogin && (
          <div>
            <label
              htmlFor="negocio"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Nome do seu negócio
            </label>
            <div className="relative">
              <Building2
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="negocio"
                type="text"
                required
                autoComplete="organization"
                placeholder="Ateliê Marina Cerimonial"
                value={negocio}
                onChange={(e) => setNegocio(e.target.value)}
                className={inputClass}
              />
            </div>
            <p className="mt-1.5 text-xs text-gray-500">
              É o nome que seus clientes veem na proposta. Dá para mudar depois.
            </p>
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            E-mail
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="voce@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Senha
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {isLogin && (
          <div className="flex items-center justify-end text-sm">
            {/* "Continuar conectado" saiu: era um checkbox sem name, sem estado e
              sem leitura no submit — desmarcar não mudava nada, porque a
              duração da sessão é sempre a do Supabase Auth. Controle que
              promete uma escolha inexistente, na primeira tela do produto. */}
            <button
              type="button"
              onClick={handleForgotPassword}
              className="font-medium text-indigo-600 hover:text-indigo-700"
            >
              Esqueceu a senha?
            </button>
          </div>
        )}

        {error && <p className="text-sm text-rose-600">{error}</p>}
        {info && <p className="text-sm text-emerald-600">{info}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading
            ? "Aguarde..."
            : isLogin
              ? "Entrar no eorganizei"
              : "Continuar para o pagamento"}
        </button>
      </form>

      {/* Quem é da equipe não cria conta: quem cria o acesso dela é a
          proprietária, em Equipe → Cadastrar. Oferecer "criar conta e
          assinar" aqui seria convidar o funcionário a abrir uma empresa
          paralela por engano. */}
      {daEquipe ? (
        <p className="mt-5 text-center text-sm text-gray-500">
          Ainda não tem acesso? Quem cadastra você é a proprietária da conta,
          em <span className="font-medium text-gray-700">Equipe</span>.
        </p>
      ) : (
        <>
          {/* no aplicativo não se cria conta: o cadastro escolhe plano e cartão */}
          <div className="fora-do-app my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-medium uppercase text-gray-400">ou</span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          {/* criar conta é o cadastro de /criar-conta (23/09/2026): dados →
              plano (Gratuito ou pago) → cartão só no pago */}
          {isLogin ? (
            <a
              href="/criar-conta"
              className="fora-do-app block w-full rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-center text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
            >
              Criar conta
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError(null);
                setInfo(null);
              }}
              className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
            >
              Já tenho conta — entrar
            </button>
          )}
        </>
      )}
      </div>
    </div>
  );
}
