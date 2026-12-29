/**
 * O aviso MIT do projeto de origem acompanha o produto.
 *
 * É a única condição da licença, e some fácil: basta alguém "limpar a marca".
 * Aqui a página é renderizada e comparada com o `LICENSE` da raiz, e a rota tem
 * de abrir sem sessão — aviso atrás de login não acompanha a cópia.
 */
import { readFileSync } from "node:fs";

import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({ auth: { getUser: async () => ({ data: { user: null } }) } }),
}));
vi.mock("@/lib/i18n/idiomaAnonimo", () => ({ idiomaDoVisitante: async () => "es" }));
vi.mock("@/lib/branding/saida", () => ({ marcaDaSaida: async () => ({ nome: "Magic Green" }) }));

import LicensesPage from "@/app/legal/licenses/page";
import { isPublicPath } from "@/lib/auth/public-paths";

describe("/legal/licenses", () => {
  it("traz o texto de LICENSE inteiro, palavra por palavra, e em espanhol ao redor", async () => {
    const { container } = render(await LicensesPage());
    expect(container.querySelector("pre")?.textContent).toBe(readFileSync("LICENSE", "utf8").trim());
    expect(container.querySelector("h1")?.textContent).toBe("Licencias de terceros");
  });

  it("abre sem sessão", () => {
    expect(isPublicPath("/legal/licenses")).toBe(true);
  });
});
