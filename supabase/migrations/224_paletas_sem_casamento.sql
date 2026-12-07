-- 224 — As paletas do acervo deixam de falar em casamento
--
-- As quatro paletas do sistema (096) servem a todo tipo de evento, mas
-- duas descrições diziam "casamento": na festa de 15 anos a família lia
-- "serve a um casamento de fim de tarde no campo" (análise de 06/12/2026).
--
-- Só troca texto, e só das paletas do sistema (empresa_id is null) que
-- ainda têm a frase original: quem editou a sua não é tocada. Pode rodar
-- de novo sem efeito.

begin;

update public.paleta_biblioteca
   set sensacao = 'Terracota queimada com verde de oliveira e muito creme. Serve a uma festa de fim de tarde no campo, com mesa longa e luz baixa.'
 where empresa_id is null
   and nome = 'Manhã de Campo'
   and sensacao like '%casamento de fim de tarde no campo%';

update public.paleta_biblioteca
   set sensacao = 'Azul acinzentado com branco quebrado e madeira clara. Festa de praia sem tema náutico, com luz de fim de manhã.'
 where empresa_id is null
   and nome = 'Sal e Névoa'
   and sensacao like '%Casamento de praia%';

-- conferência: nenhuma paleta do sistema fala em casamento
do $$
declare
  v int;
begin
  select count(*) into v
    from public.paleta_biblioteca
   where empresa_id is null and sensacao ilike '%casamento%';
  if v > 0 then
    raise exception 'ainda há % paleta(s) do sistema falando em casamento', v;
  end if;
  raise notice '224 ok: paletas do sistema sem a palavra casamento';
end $$;

commit;
