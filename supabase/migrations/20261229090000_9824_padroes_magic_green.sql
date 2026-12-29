-- manifest: **Empresa nova nasce em espanhol, no fuso do Equador e em dólar.** Troca só o DEFAULT de `organizations` (locale, timezone, currency) e o da moeda de negócio, proposta, produto e venda; nenhuma linha existente muda.
--
-- Magic Green é vendido primeiro no Equador. O valor do banco e o do código andam juntos:
-- `IDIOMA_PADRAO` (lib/i18n/idiomas.ts), `FUSO_PADRAO` (lib/tempo/fusos.ts) e `MOEDA_PADRAO`
-- (lib/money.ts). Quem se cadastra em português segue nascendo no Brasil em real, porque
-- `lib/auth/perfil-da-empresa-nova.ts` grava os três valores por extenso.
--
-- `orders` e `pagamento_recebimentos` ficam em BRL de propósito: quem os escreve são
-- integrações que só operam no Brasil.
alter table public.organizations
  alter column locale set default 'es',
  alter column timezone set default 'America/Guayaquil',
  alter column currency set default 'USD';
alter table public.crm_leads alter column currency set default 'USD';
alter table public.crm_proposals alter column moeda set default 'USD';
alter table public.catalog_products alter column moeda set default 'USD';
alter table public.vendas_registradas alter column currency set default 'USD';
