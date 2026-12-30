import { describe, expect, it } from "vitest";

import { lastLine, sql } from "./gov-helpers";

/** 9825: o funil que o gatilho semeia nasce no idioma da empresa, com os mesmos slugs. */
function funilDe(slug: string, locale: string): string {
  return lastLine(
    sql(`
      insert into public.organizations (slug, legal_name, display_name, locale)
        values ('${slug}', 'Funil', 'Funil', '${locale}');
      select string_agg(s.slug || '=' || s.name, ', ' order by s.position)
        from public.crm_stages s
        join public.organizations o on o.id = s.organization_id
       where o.slug = '${slug}';
    `),
  );
}

describe("9825 · o funil inicial segue o idioma da empresa", () => {
  it("em espanhol, as etapas nascem em espanhol", () => {
    expect(funilDe("inv-9825-es", "es")).toBe(
      "carrinho_abandonado=Carrito abandonado, aguardando_pagamento=Esperando el pago, pago=Pagado, " +
        "em_separacao=En preparación, enviado=Enviado, entregue=Entregado, pos_venda=Posventa, cancelado=Cancelado",
    );
  });

  it("em português, as de sempre", () => {
    expect(funilDe("inv-9825-pt", "pt-BR")).toBe(
      "carrinho_abandonado=Carrinho abandonado, aguardando_pagamento=Aguardando pagamento, pago=Pago, " +
        "em_separacao=Em separação, enviado=Enviado, entregue=Entregue, pos_venda=Pós-venda, cancelado=Cancelado",
    );
  });
});
