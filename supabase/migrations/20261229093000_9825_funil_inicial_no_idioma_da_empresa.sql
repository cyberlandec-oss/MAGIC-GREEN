-- manifest: **O funil inicial nasce no idioma da empresa.** Empresa em português recebe as etapas de sempre; as demais, em espanhol. Os slugs não mudam e nenhum funil existente é tocado.
--
-- `create or replace` preserva dono e privilégios; o gatilho `trg_seed_default_pipeline_for_org` segue o mesmo.
create or replace function public.fn_seed_default_pipeline_for_org() returns trigger
  language plpgsql
  set search_path to 'public', 'pg_temp'
as $function$
declare
  v_pipeline_id uuid;
  v_position numeric := 1000;
  v_portugues boolean := new.locale like 'pt%';
  r record;
begin
  insert into public.crm_pipelines (organization_id, name, slug, is_default, position)
  values (new.id, 'Pedidos', 'pedidos', true, 1000)
  returning id into v_pipeline_id;

  -- O slug é a chave que o resto do sistema lê: igual nos dois idiomas.
  for r in
    select * from (values
      ('Carrinho abandonado',  'Carrito abandonado', 'carrinho_abandonado',  false, false),
      ('Aguardando pagamento', 'Esperando el pago',  'aguardando_pagamento', false, false),
      ('Pago',                 'Pagado',             'pago',                 true,  false),
      ('Em separação',         'En preparación',     'em_separacao',         false, false),
      ('Enviado',              'Enviado',            'enviado',              false, false),
      ('Entregue',             'Entregado',          'entregue',             false, false),
      ('Pós-venda',            'Posventa',           'pos_venda',            false, false),
      ('Cancelado',            'Cancelado',          'cancelado',            false, true)
    ) as t(nome_pt, nome_es, stage_slug, won, lost)
  loop
    insert into public.crm_stages (organization_id, pipeline_id, name, slug, position, is_won, is_lost)
    values (new.id, v_pipeline_id, case when v_portugues then r.nome_pt else r.nome_es end,
            r.stage_slug, v_position, r.won, r.lost);
    v_position := v_position + 1000;
  end loop;

  return new;
end
$function$;
