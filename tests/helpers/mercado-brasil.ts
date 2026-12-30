/**
 * Fixa o mercado de casa no Brasil para o arquivo que prova TEXTO em português
 * ou relógio de São Paulo com fixture que não declara idioma nem fuso:
 *
 *   vi.mock("@/lib/padroes-do-produto", () => import("@/tests/helpers/mercado-brasil"));
 *
 * Não use em teste que afirma QUAL é o padrão: esse tem de ver o valor real.
 */
export const PADROES_DO_PRODUTO = {
  idioma: "pt-BR",
  fuso: "America/Sao_Paulo",
  moeda: "BRL",
} as const;
