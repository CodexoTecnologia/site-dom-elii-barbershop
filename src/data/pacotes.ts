/**
 * PACOTES MENSAIS — fonte única da verdade.
 *
 * Espelha o catálogo impresso "Pacotes Mensais" da barbearia (07/12/2026).
 *
 * PARA ATUALIZAR: mude `preco` (valor do pacote) ou a composição em `itens`.
 * O preço "de" (riscado) NÃO é digitado: é a soma dos serviços avulsos de
 * src/data/servicos.ts. Assim, se o preço avulso mudar no Booksy, o riscado
 * acompanha sozinho e nunca mostra um valor que o cliente não encontra.
 */
import { todosServicos } from "./servicos";

type SlugServico =
  | "corte-de-cabelo"
  | "barba"
  | "sobrancelha"
  | "cabelo-e-barba"
  | "cabelo-barba-e-sobrancelha";

export type Pacote = {
  slug: string;
  titulo: string;
  itens: { servico: SlugServico; quantidade: number }[];
  preco: number;
};

export type GrupoPacote = {
  slug: string;
  nome: string;
  /** Nome no singular de cada unidade, para "cada X sai por". Só em pacote de um serviço só. */
  unidade?: string;
  /** Foto de fundo dos cards do grupo (de /public/clientes). */
  imagem: string;
  pacotes: Pacote[];
};

const um = (servico: SlugServico, quantidade: number) => [
  { servico, quantidade },
];

export const gruposPacotes: GrupoPacote[] = [
  {
    slug: "cortes",
    imagem: "/clientes/corte-7.jpeg",
    nome: "Cortes",
    unidade: "corte",
    pacotes: [
      { slug: "3-cortes", titulo: "3 Cortes", itens: um("corte-de-cabelo", 3), preco: 135 },
      { slug: "4-cortes", titulo: "4 Cortes", itens: um("corte-de-cabelo", 4), preco: 180 },
    ],
  },
  {
    slug: "barbas",
    imagem: "/clientes/barba-2.jpeg",
    nome: "Barbas",
    unidade: "barba",
    pacotes: [
      { slug: "3-barbas", titulo: "3 Barbas", itens: um("barba", 3), preco: 120 },
      { slug: "4-barbas", titulo: "4 Barbas", itens: um("barba", 4), preco: 160 },
    ],
  },
  {
    slug: "combos",
    imagem: "/clientes/barba-1.jpeg",
    nome: "Combos",
    unidade: "combo",
    pacotes: [
      { slug: "2-combos", titulo: "2 Combos", itens: um("cabelo-e-barba", 2), preco: 160 },
      { slug: "3-combos", titulo: "3 Combos", itens: um("cabelo-e-barba", 3), preco: 240 },
      { slug: "4-combos", titulo: "4 Combos", itens: um("cabelo-e-barba", 4), preco: 320 },
    ],
  },
  {
    slug: "completos",
    imagem: "/clientes/cabelo-e-barba-2.jpeg",
    nome: "Completos",
    unidade: "completo",
    pacotes: [
      { slug: "2-completos", titulo: "2 Completos", itens: um("cabelo-barba-e-sobrancelha", 2), preco: 185 },
      { slug: "3-completos", titulo: "3 Completos", itens: um("cabelo-barba-e-sobrancelha", 3), preco: 275 },
      { slug: "4-completos", titulo: "4 Completos", itens: um("cabelo-barba-e-sobrancelha", 4), preco: 340 },
    ],
  },
  {
    slug: "corte-e-sobrancelha",
    imagem: "/clientes/corte-e-sobrancelha-1.jpeg",
    nome: "Corte e sobrancelha",
    pacotes: [
      {
        slug: "2-cortes-1-sobrancelha",
        titulo: "2 Cortes + 1 Sobrancelha",
        itens: [{ servico: "corte-de-cabelo", quantidade: 2 }, { servico: "sobrancelha", quantidade: 1 }],
        preco: 105,
      },
      {
        slug: "2-cortes-2-sobrancelhas",
        titulo: "2 Cortes + 2 Sobrancelhas",
        itens: [{ servico: "corte-de-cabelo", quantidade: 2 }, { servico: "sobrancelha", quantidade: 2 }],
        preco: 120,
      },
      {
        slug: "3-cortes-3-sobrancelhas",
        titulo: "3 Cortes + 3 Sobrancelhas",
        itens: [{ servico: "corte-de-cabelo", quantidade: 3 }, { servico: "sobrancelha", quantidade: 3 }],
        preco: 180,
      },
      {
        slug: "4-cortes-4-sobrancelhas",
        titulo: "4 Cortes + 4 Sobrancelhas",
        itens: [{ servico: "corte-de-cabelo", quantidade: 4 }, { servico: "sobrancelha", quantidade: 4 }],
        preco: 240,
      },
    ],
  },
  {
    slug: "cortes-e-barbas",
    imagem: "/clientes/barba-e-toalha-1.jpeg",
    nome: "Cortes e barbas",
    pacotes: [
      {
        slug: "3-cortes-2-barbas",
        titulo: "3 Cortes + 2 Barbas",
        itens: [{ servico: "corte-de-cabelo", quantidade: 3 }, { servico: "barba", quantidade: 2 }],
        preco: 215,
      },
      // 4 Cortes + 2 Barbas: o catálogo impresso diz R$ 200,00 (de R$ 320,00),
      // mais barato que o 3 Cortes + 2 Barbas. Fora do site até a barbearia
      // confirmar o valor certo.
      {
        slug: "4-barbas-2-cortes",
        titulo: "4 Barbas + 2 Cortes",
        itens: [{ servico: "barba", quantidade: 4 }, { servico: "corte-de-cabelo", quantidade: 2 }],
        preco: 250,
      },
    ],
  },
];

export const todosPacotes: Pacote[] = gruposPacotes.flatMap((g) => g.pacotes);

/** Soma dos serviços avulsos do pacote — o preço "de", riscado. */
export function precoAvulso(pacote: Pacote): number {
  return pacote.itens.reduce((total, { servico, quantidade }) => {
    const s = todosServicos.find((x) => x.slug === servico);
    if (!s) throw new Error(`Pacote ${pacote.slug}: serviço "${servico}" não existe em servicos.ts`);
    return total + s.preco * quantidade;
  }, 0);
}

/** Singular e plural de cada serviço, para a lista "Inclui". */
const nomes: Record<SlugServico, [string, string]> = {
  "corte-de-cabelo": ["corte de cabelo", "cortes de cabelo"],
  barba: ["barba", "barbas"],
  sobrancelha: ["sobrancelha", "sobrancelhas"],
  "cabelo-e-barba": ["combo cabelo e barba", "combos cabelo e barba"],
  "cabelo-barba-e-sobrancelha": [
    "completo (cabelo, barba e sobrancelha)",
    "completos (cabelo, barba e sobrancelha)",
  ],
};

/** Ex.: ["3 cortes de cabelo", "2 barbas"]. */
export function itensPorExtenso(pacote: Pacote): string[] {
  return pacote.itens.map(
    ({ servico, quantidade }) =>
      `${quantidade} ${nomes[servico][quantidade === 1 ? 0 : 1]}`
  );
}

/** Quantidade total de atendimentos no pacote, para "cada X sai por". */
export function quantidadeTotal(pacote: Pacote): number {
  return pacote.itens.reduce((t, i) => t + i.quantidade, 0);
}
