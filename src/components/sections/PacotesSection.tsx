"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Revelar } from "@/components/ui/Revelar";
import { rolarUmItem } from "@/lib/carrossel";
import { precoEmReais } from "@/data/servicos";
import {
  gruposPacotes,
  itensPorExtenso,
  precoAvulso,
} from "@/data/pacotes";
import { whatsappComMensagem } from "@/data/negocio";

/**
 * PACOTES MENSAIS — carrossel no mesmo padrão da Galeria: scroll nativo com
 * snap, próximo card cortado na borda, setas laterais e barra de avanço.
 * O JS só desenha as pistas; sem ele o trilho continua rolando.
 *
 * `resumo` (home): só o primeiro pacote de cada um dos quatro grupos
 * principais e um link para a lista completa em /servicos.
 */
export function PacotesSection({ resumo = false }: { resumo?: boolean }) {
  const trilhoRef = useRef<HTMLUListElement>(null);
  const marcadorRef = useRef<HTMLSpanElement>(null);
  const [noComeco, setNoComeco] = useState(true);
  const [noFim, setNoFim] = useState(false);

  const medir = useCallback(() => {
    const trilho = trilhoRef.current;
    const marcador = marcadorRef.current;
    if (!trilho) return;

    const percorrivel = trilho.scrollWidth - trilho.clientWidth;
    const avanco = Math.min(
      Math.max(percorrivel > 0 ? trilho.scrollLeft / percorrivel : 0, 0),
      1
    );

    if (marcador) {
      const trecho =
        Math.min(trilho.clientWidth / Math.max(trilho.scrollWidth, 1), 1) * 100;
      marcador.style.width = `${trecho}%`;
      marcador.style.left = `${avanco * (100 - trecho)}%`;
    }

    setNoComeco(trilho.scrollLeft <= 2);
    setNoFim(trilho.scrollLeft >= percorrivel - 2);
  }, []);

  useEffect(() => {
    const trilho = trilhoRef.current;
    if (!trilho) return;

    let pendente = false;
    const aoRolar = () => {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(() => {
        pendente = false;
        medir();
      });
    };

    medir();
    trilho.addEventListener("scroll", aoRolar, { passive: true });
    const observador = new ResizeObserver(aoRolar);
    observador.observe(trilho);

    return () => {
      trilho.removeEventListener("scroll", aoRolar);
      observador.disconnect();
    };
  }, [medir]);

  const cards = resumo
    ? gruposPacotes.slice(0, 4).map((grupo) => ({ grupo, pacote: grupo.pacotes[0] }))
    : gruposPacotes.flatMap((grupo) =>
        grupo.pacotes.map((pacote) => ({ grupo, pacote }))
      );

  return (
    <section
      id={resumo ? undefined : "pacotes-mensais"}
      className="relative w-full bg-[#0A0A0A] py-24 md:py-32 border-t border-white/5 scroll-mt-24"
      aria-labelledby="titulo-pacotes"
    >
      <div className="container mx-auto px-6 md:px-12">
        <Revelar className="flex flex-col mb-10 md:mb-12 max-w-2xl">
          <p className="text-xs font-bold text-zinc-400 tracking-[0.3em] uppercase mb-6 flex items-center gap-4">
            <span className="w-12 h-px bg-zinc-700" /> Pacotes mensais
          </p>

          <h2
            id="titulo-pacotes"
            className="text-4xl md:text-5xl font-bold tracking-tighter text-white uppercase leading-[1.1] mb-6"
          >
            Vem todo mês? <br className="hidden md:block" />
            <span className="text-zinc-500">Pague menos.</span>
          </h2>

          <p className="text-zinc-300 font-light leading-relaxed">
            Feche os atendimentos do mês num pacote e pague cerca de 20% menos
            que o avulso.{" "}
            {resumo
              ? "Veja alguns abaixo."
              : "Toque no pacote para contratar pelo WhatsApp."}
          </p>
        </Revelar>
      </div>

      <div className="relative">
        <ul
          ref={trilhoRef}
          tabIndex={0}
          role="group"
          aria-label="Pacotes mensais da Dom Elii Barbershop. Role para o lado para ver os demais."
          className="carrossel trilho flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-6 md:scroll-px-12 px-6 md:px-12 pb-1"
        >
          {cards.map(({ grupo, pacote }) => {
            const de = precoAvulso(pacote);
            const economia = de - pacote.preco;
            const link = whatsappComMensagem(
              `Olá! Vim pelo site e gostaria de contratar o pacote mensal ${pacote.titulo} (${precoEmReais(pacote.preco)}).`
            );
            return (
              <li
                key={pacote.slug}
                className="flex-shrink-0 snap-start w-[78vw] sm:w-[290px] md:w-[300px]"
              >
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-sm border border-white/15 bg-zinc-900 p-7 transition-colors hover:border-white/50"
                >
                  {/*
                    Foto de fundo como nos cards de serviço. `next/image` sem
                    `priority` = lazy: só baixa quando o card chega perto da
                    tela, então não pesa no carregamento inicial da home.
                    O degradê escuro embaixo garante contraste do preço.
                  */}
                  <Image
                    src={grupo.imagem}
                    alt=""
                    fill
                    quality={65}
                    sizes="(max-width: 640px) 78vw, 300px"
                    draggable={false}
                    className="object-cover opacity-50 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/40"
                  />
                  <h3 className="relative text-2xl font-bold uppercase tracking-tighter text-white leading-tight mb-2">
                    {pacote.titulo}
                  </h3>
                  <p className="relative text-sm text-zinc-200 leading-snug mb-8">
                    {itensPorExtenso(pacote).join(" + ")}
                  </p>

                  <div className="relative mt-auto">
                    {economia > 0 && (
                      <p className="text-sm text-zinc-300 mb-1">
                        <s>{precoEmReais(de)}</s>
                        <span className="ml-2 text-white">
                          economize {precoEmReais(economia)}
                        </span>
                      </p>
                    )}
                    <p className="text-4xl font-bold tracking-tighter text-white">
                      {precoEmReais(pacote.preco)}
                    </p>
                    <span className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-300 group-hover:text-white transition-colors">
                      Quero este pacote
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => rolarUmItem(trilhoRef.current, -1)}
          disabled={noComeco}
          aria-label="Ver pacotes anteriores"
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 backdrop-blur-sm text-white transition-opacity hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => rolarUmItem(trilhoRef.current, 1)}
          disabled={noFim}
          aria-label="Ver próximos pacotes"
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 backdrop-blur-sm text-white transition-opacity hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-0"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="mt-8 flex items-center gap-6">
          <div
            aria-hidden="true"
            className="relative h-1.5 flex-grow overflow-hidden rounded-full bg-white/10"
          >
            <span
              ref={marcadorRef}
              className="galeria-marcador absolute inset-y-0 left-0 rounded-full bg-white"
            />
          </div>
        </div>

        {resumo ? (
          <Link
            href="/servicos#pacotes-mensais"
            className="mt-10 group inline-flex items-center gap-3 text-xs font-bold text-zinc-300 uppercase tracking-widest hover:text-white transition-colors"
          >
            Ver todos os pacotes mensais
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <a
            href={whatsappComMensagem(
              "Olá! Vim pelo site e gostaria de saber mais sobre os pacotes mensais."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 group inline-flex items-center gap-3 text-xs font-bold text-zinc-300 uppercase tracking-widest hover:text-white transition-colors"
          >
            Tirar dúvidas no WhatsApp
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </section>
  );
}
