import type { Metadata } from "next";
import { ServicosClient } from "./ServicosClient";
import { JsonLd } from "@/components/JsonLd";
import { schemaBreadcrumb } from "@/lib/schema";
import { criarMetadata } from "@/lib/seo";
import { precoEmReais, precoMinimo, todosServicos } from "@/data/servicos";

const precoCorte = todosServicos.find((s) => s.slug === "corte-de-cabelo")!.preco;

export const metadata: Metadata = criarMetadata({
  titulo: "Preços de Barbearia em Curitiba",
  descricao: `Tabela de preços da Dom Elii Barbershop, em Curitiba: corte de cabelo por ${precoEmReais(
    precoCorte
  )}, barba, platinado, luzes, sobrancelha e outros serviços desde ${precoEmReais(
    precoMinimo
  )}, e pacotes mensais com cerca de 20% de desconto.`,
  caminho: "/servicos",
});

export default function ServicosPage() {
  return (
    <>
      <JsonLd
        data={schemaBreadcrumb([
          { nome: "Início", caminho: "/" },
          { nome: "Serviços e Preços", caminho: "/servicos" },
        ])}
      />
      <ServicosClient />
    </>
  );
}
