-- 222 — O pedido de exclusão da conta (29/11/2026)
--
-- O Google Play exige, para publicar o aplicativo, um endereço na web
-- onde a pessoa pede a exclusão da conta e dos dados (e o mesmo caminho
-- dentro do app). A página /excluir-conta grava o pedido aqui; o dono vê
-- em /admin/logins e atende em até 30 dias.
--
-- Quem grava é o SERVIDOR (chave de serviço), depois de conferir a sessão:
-- o user_id e o e-mail saem do login, nunca do navegador. Por isso a
-- tabela não tem policy nenhuma e a API pública não tem acesso.
--
-- user_id fica nulo quando o login é apagado (on delete set null): a linha
-- continua como prova de que o pedido existiu e foi atendido.

begin;

create table if not exists public.pedido_exclusao_conta (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users (id) on delete set null,
  email       text not null check (char_length(email) between 3 and 320),
  -- a casa de onde a pessoa pediu: a da cerimonialista (equipe) ou o
  -- portal da família
  quem        text not null check (quem in ('equipe', 'familia')),
  -- opcional, o que ela quis dizer
  motivo      text check (motivo is null or char_length(motivo) <= 500),
  pedido_em   timestamptz not null default now(),
  atendido_em timestamptz
);

-- um pedido aberto por login: pedir de novo não duplica
create unique index if not exists uq_pedido_exclusao_aberto
  on public.pedido_exclusao_conta (user_id)
  where atendido_em is null;

create index if not exists idx_pedido_exclusao_abertos
  on public.pedido_exclusao_conta (pedido_em)
  where atendido_em is null;

alter table public.pedido_exclusao_conta enable row level security;
-- Sem policy, de propósito: ver o cabeçalho.

revoke all on table public.pedido_exclusao_conta from public, anon, authenticated;
grant select, insert, update, delete on table public.pedido_exclusao_conta to service_role;

commit;

-- Conferência: tudo deve sair true.
select
  exists (select 1 from information_schema.tables
           where table_schema = 'public' and table_name = 'pedido_exclusao_conta')               as tabela_existe,
  (select relrowsecurity from pg_class where oid = 'public.pedido_exclusao_conta'::regclass)       as rls_ligada,
  not exists (select 1 from information_schema.role_table_grants
               where table_schema = 'public' and table_name = 'pedido_exclusao_conta'
                 and grantee in ('anon', 'authenticated'))                                         as api_publica_fechada,
  (select count(*) = 4 from information_schema.role_table_grants
    where table_schema = 'public' and table_name = 'pedido_exclusao_conta'
      and grantee = 'service_role'
      and privilege_type in ('SELECT', 'INSERT', 'UPDATE', 'DELETE'))                              as servidor_tem_acesso,
  exists (select 1 from pg_indexes
           where schemaname = 'public' and indexname = 'uq_pedido_exclusao_aberto')                as um_pedido_aberto_por_login;
