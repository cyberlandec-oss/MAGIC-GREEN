/**
 * O par de `mercado-brasil.ts` para a suíte de invariantes: importe pelo efeito,
 *
 *   import "@/tests/helpers/mercado-brasil-no-banco";
 *
 * em arquivo cuja fixture cria organização sem idioma, fuso nem moeda e prova
 * texto em português ou relógio de São Paulo. Troca só o DEFAULT, no banco
 * descartável do próprio arquivo (`tests/db/banco-limpo-por-arquivo.ts`).
 */
import { sql } from "../invariants/gov-helpers";

sql(`alter table public.organizations
  alter column locale set default 'pt-BR',
  alter column timezone set default 'America/Sao_Paulo',
  alter column currency set default 'BRL';`);
