import type { Metadata } from "next";

import { NOME_DO_PROJETO_DE_ORIGEM } from "@/lib/branding";
import { marcaDaSaida } from "@/lib/branding/saida";
import { traduzir } from "@/lib/i18n/dicionario";
import { idiomaDoVisitante } from "@/lib/i18n/idiomaAnonimo";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Licencias de terceros" };

/**
 * Os avisos de licença do que este produto incorpora.
 *
 * ⚠️ NÃO REMOVA. O produto deriva de um projeto sob licença MIT, e a única
 * condição dela é que o aviso de direitos autorais e o texto da licença
 * acompanhem as cópias. O texto abaixo é o de `LICENSE`, na raiz, palavra por
 * palavra e em inglês: tradução de licença não vale como o aviso exigido. Quem
 * cobra a igualdade é `tests/unit/licencas-de-terceiros.test.tsx`.
 */
const LICENCA_DO_PROJETO_DE_ORIGEM = `MIT License

Copyright (c) 2026 Rafael Melgaço

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const COMPONENTES: readonly { nome: string; licenca: string }[] = [
  { nome: "Next.js · React · Tailwind CSS · Radix UI · shadcn/ui", licenca: "MIT" },
  { nome: "Supabase (supabase-js, ssr)", licenca: "MIT" },
  { nome: "Vercel AI SDK", licenca: "Apache-2.0" },
  { nome: "WhatsApp HTTP API (devlikeapro)", licenca: "Apache-2.0" },
  { nome: "Lucide", licenca: "ISC" },
  { nome: "PDF.js", licenca: "Apache-2.0" },
  { nome: "sharp / libvips", licenca: "Apache-2.0 / LGPL-3.0-or-later" },
  {
    nome: "Atkinson Hyperlegible · Bricolage Grotesque · Fraunces · IBM Plex · Inter · JetBrains Mono · Manrope · Plus Jakarta Sans · Sora · Source Serif 4",
    licenca: "SIL Open Font License 1.1",
  },
];

export default async function LicensesPage() {
  const marca = await marcaDaSaida(null);
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const idioma = await idiomaDoVisitante(
    (user?.user_metadata?.locale as string | undefined) ?? null,
  );
  const t = (texto: string) => traduzir(texto, idioma);

  return (
    <>
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{t("Licenças de terceiros")}</h1>
        <p className="text-muted-foreground">
          {t("Software de terceiros incluído em")} {marca.nome}.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-base font-semibold">{NOME_DO_PROJETO_DE_ORIGEM}</h2>
        <p>
          {t(
            "Este produto é baseado neste projeto, usado sob a licença abaixo. Os autores dele não têm vínculo com este produto nem o endossam.",
          )}
        </p>
        <pre
          lang="en"
          className="whitespace-pre-wrap rounded-md border bg-muted/40 p-4 text-xs leading-relaxed"
        >
          {LICENCA_DO_PROJETO_DE_ORIGEM}
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold">{t("Outros componentes principais")}</h2>
        <ul className="list-disc space-y-1 pl-5">
          {COMPONENTES.map((c) => (
            <li key={c.nome}>
              {c.nome} — <span className="text-muted-foreground">{c.licenca}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
