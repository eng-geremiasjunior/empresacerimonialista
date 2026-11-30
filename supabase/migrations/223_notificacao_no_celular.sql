-- 223 — A notificação no celular (30/11/2026)
--
-- O aplicativo Android (pasta aplicativo/) entrega no celular o mesmo
-- aviso do sino. Um ponto só: TODO aviso nasce como linha em
-- public.notifications (pelo servidor ou pelas funções do banco, umas 40),
-- então o gatilho fica nela e nenhuma das 40 precisa mudar.
--
--   1) dispositivo_push — o endereço de cada celular (o token do Firebase)
--      e de quem ele é. O servidor grava depois de conferir a sessão; o
--      user_id sai do login, nunca do aparelho. Sem policy: a API pública
--      não lê nem escreve.
--   2) push_ajuste — onde o banco chama o site e o segredo da chamada
--      (o mesmo desenho do google_agenda_ajuste, 168).
--   3) o gatilho — depois de cada aviso, se a pessoa tem celular
--      registrado, o pg_net chama /api/push/enviar com o id do aviso. Sem
--      celular, nem chama. Sem pg_net, a chamada falha, a exceção é
--      engolida e o sino continua entregando: a notificação no celular é
--      melhor esforço, o sino é a garantia.
--
-- O conteúdo do aviso NÃO viaja na chamada: vai só o id, e o site relê a
-- linha com a chave de serviço.

begin;

-- ------------------------------------------------------------
-- 1) Os celulares
-- ------------------------------------------------------------
create table if not exists public.dispositivo_push (
  token        text primary key check (char_length(token) between 20 and 4096),
  user_id      uuid not null references auth.users (id) on delete cascade,
  plataforma   text not null default 'android' check (plataforma in ('android', 'ios')),
  criado_em    timestamptz not null default now(),
  -- a última vez que o app confirmou o endereço (abre o app = confirma)
  visto_em     timestamptz not null default now()
);

create index if not exists idx_dispositivo_push_user
  on public.dispositivo_push (user_id);

alter table public.dispositivo_push enable row level security;
-- Sem policy, de propósito: ver o cabeçalho.

revoke all on table public.dispositivo_push from public, anon, authenticated;
grant select, insert, update, delete on table public.dispositivo_push to service_role;

-- ------------------------------------------------------------
-- 2) Onde chamar
-- ------------------------------------------------------------
create table if not exists public.push_ajuste (
  id        smallint primary key default 1 check (id = 1),
  url       text not null default 'https://eorganizei.com.br/api/push/enviar',
  segredo   text not null default encode(gen_random_bytes(24), 'hex'),
  criado_em timestamptz not null default now()
);
alter table public.push_ajuste enable row level security;
revoke all on table public.push_ajuste from public, anon, authenticated;
grant select on table public.push_ajuste to service_role;
insert into public.push_ajuste (id) values (1) on conflict (id) do nothing;

-- ------------------------------------------------------------
-- 3) O gatilho
-- ------------------------------------------------------------
create or replace function public.push_trg_aviso()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_url     text;
  v_segredo text;
begin
  begin
    if not exists (select 1 from public.dispositivo_push d where d.user_id = new.cerimonialista_id) then
      return null;
    end if;
    select a.url, a.segredo into v_url, v_segredo
    from public.push_ajuste a
    where a.id = 1;
    if coalesce(v_url, '') = '' then
      return null;
    end if;
    perform net.http_post(
      url := v_url,
      body := jsonb_build_object('id', new.id),
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-eorg-push', v_segredo),
      timeout_milliseconds := 8000
    );
  exception when others then
    null;
  end;
  return null;
end;
$$;
revoke all on function public.push_trg_aviso() from public, anon, authenticated;

drop trigger if exists trg_push_aviso on public.notifications;
create trigger trg_push_aviso
  after insert
  on public.notifications
  for each row execute function public.push_trg_aviso();

commit;

-- Conferência: tudo deve sair true.
select
  (select relrowsecurity from pg_class where oid = 'public.dispositivo_push'::regclass)               as rls_dispositivo,
  (select relrowsecurity from pg_class where oid = 'public.push_ajuste'::regclass)                    as rls_ajuste,
  not exists (select 1 from information_schema.role_table_grants
               where table_schema = 'public' and table_name in ('dispositivo_push', 'push_ajuste')
                 and grantee in ('anon', 'authenticated'))                                             as api_publica_fechada,
  (select count(*) = 4 from information_schema.role_table_grants
    where table_schema = 'public' and table_name = 'dispositivo_push'
      and grantee = 'service_role'
      and privilege_type in ('SELECT', 'INSERT', 'UPDATE', 'DELETE'))                                  as servidor_grava_celular,
  exists (select 1 from information_schema.role_table_grants
           where table_schema = 'public' and table_name = 'push_ajuste'
             and grantee = 'service_role' and privilege_type = 'SELECT')                               as servidor_le_segredo,
  (select count(*) = 1 from public.push_ajuste)                                                        as ajuste_criado,
  exists (select 1 from pg_trigger
           where tgname = 'trg_push_aviso' and tgrelid = 'public.notifications'::regclass)             as gatilho_no_sino,
  exists (select 1 from pg_extension where extname = 'pg_net')                                         as pg_net_ligado;
