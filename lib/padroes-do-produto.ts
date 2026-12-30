/**
 * O mercado de casa do Magic Green: o que vale para quem ainda não escolheu nada.
 *
 * Um lugar só, sem dependência nenhuma. Quem usa importa de `lib/i18n/idiomas.ts`
 * (`IDIOMA_PADRAO`), `lib/tempo/fusos.ts` (`FUSO_PADRAO`) ou `lib/money.ts`
 * (`MOEDA_PADRAO`), que releem daqui. O DEFAULT de `organizations` no banco
 * (migration 9824) anda junto.
 */
export const PADROES_DO_PRODUTO = {
  idioma: "es",
  fuso: "America/Guayaquil",
  moeda: "USD",
} as const;
