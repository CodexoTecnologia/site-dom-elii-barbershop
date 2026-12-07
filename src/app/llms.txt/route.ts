import {
  negocio,
  enderecoLinhaUnica,
  horarioLegivel,
  SITE_URL,
} from "@/data/negocio";
import { catalogoServicos, precoFormatado } from "@/data/servicos";
import { gruposPacotes, itensPorExtenso, precoAvulso } from "@/data/pacotes";
import { precoEmReais } from "@/data/servicos";
import { artigosBlog } from "@/data/artigos";

/**
 * /llms.txt — resumo do site em Markdown para assistentes de IA (ChatGPT,
 * Perplexity, Claude). Gerado dos mesmos dados das páginas: preço, horário
 * e endereço mudam aqui sozinhos. O Google ignora este arquivo; ele é só
 * um atalho para quem lê o site por IA.
 */
export const dynamic = "force-static";

export function GET() {
  const linhas: string[] = [
    `# ${negocio.nome}`,
    "",
    `> ${negocio.descricaoLonga}`,
    "",
    "## Contato e localização",
    "",
    `- Endereço: ${enderecoLinhaUnica}`,
    `- Telefone e WhatsApp: ${negocio.telefone}`,
    `- Agendamento online: ${negocio.links.booksy}`,
    `- Instagram: ${negocio.links.instagram}`,
    "",
    "## Horário de funcionamento",
    "",
    ...negocio.horarios.map((h) => `- ${h.rotulo}: ${horarioLegivel(h)}`),
    "",
    "## Serviços e preços",
    "",
    ...catalogoServicos.flatMap((c) => [
      `### ${c.categoria}`,
      "",
      ...c.servicos.map(
        (s) => `- ${s.titulo}: ${precoFormatado(s)} (${s.duracaoMin} min). ${s.descricao}`
      ),
      "",
    ]),
    "## Pacotes mensais (cerca de 20% de desconto)",
    "",
    "Contratados pelo WhatsApp, para usar ao longo do mês.",
    "",
    ...gruposPacotes.flatMap((g) =>
      g.pacotes.map(
        (p) =>
          `- ${p.titulo}: ${precoEmReais(p.preco)} (avulso sairia ${precoEmReais(precoAvulso(p))}). Inclui ${itensPorExtenso(p).join(" + ")}.`
      )
    ),
    "",
    "## Páginas",
    "",
    `- [Serviços e preços](${SITE_URL}/servicos)`,
    `- [Barbearia em Curitiba](${SITE_URL}/barbearia-curitiba)`,
    `- [Perguntas frequentes](${SITE_URL}/faq)`,
    `- [Blog](${SITE_URL}/blog)`,
    "",
    "## Artigos",
    "",
    ...artigosBlog.map((a) => `- [${a.titulo}](${SITE_URL}/blog/${a.slug})`),
    "",
  ];

  return new Response(linhas.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
