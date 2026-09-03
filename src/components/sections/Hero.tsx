import { Marquee } from "@/components/effects/Marquee";
import { Reveal } from "@/components/effects/Reveal";
import { PrimaryLink } from "@/components/ui/PrimaryLink";

export function Hero() {
  return (
    <section id="topo" className="noise relative min-h-[100svh] pt-28 md:pt-36">
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="gdr-container relative z-10 flex min-h-[calc(100svh-10rem)] items-end pb-16 md:items-center md:pb-20">
        <div className="max-w-[900px]">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_16px_rgba(167,139,250,.9)]" />
              Estratégia • Execução • Crescimento
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="max-w-[980px] text-[clamp(3.4rem,8.4vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.072em]">
              Transformamos <span className="text-gradient">visão</span> em movimento.
            </h1>
          </Reveal>
          <Reveal delay={0.12} className="mt-7 flex max-w-2xl flex-col gap-7 md:ml-1 md:mt-9">
            <p className="max-w-xl text-base leading-7 text-white/55 md:text-lg md:leading-8">A GDR conecta estratégia, criatividade, tecnologia e execução para transformar oportunidades em crescimento consistente.</p>
            <div className="flex flex-wrap items-center gap-4">
              <PrimaryLink href="#solucoes">Conheça a GDR</PrimaryLink>
              <a href="#metodo" className="px-3 py-3 text-sm font-medium text-white/50 transition hover:text-white">Ver nosso método ↓</a>
            </div>
          </Reveal>
        </div>
      </div>
      <Marquee />
    </section>
  );
}
