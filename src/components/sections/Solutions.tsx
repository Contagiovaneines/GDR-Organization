import { Reveal } from "@/components/effects/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { solutions } from "@/data/site";

export function Solutions() {
  return (
    <section id="solucoes" className="section-shell relative">
      <div className="gdr-container">
        <Reveal className="max-w-4xl">
          <SectionLabel>Capacidades</SectionLabel>
          <h2 className="text-[clamp(2.8rem,5.7vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em]">Da estratégia ao resultado, <span className="text-white/35">sem perder o fio.</span></h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-2 md:mt-20">
          {solutions.map((solution, index) => (
            <Reveal key={solution.title} delay={index * 0.04}>
              <article className={`glass group relative overflow-hidden rounded-[30px] p-7 transition duration-500 hover:-translate-y-1 md:p-9 ${solution.size === "large" ? "min-h-[360px]" : "min-h-[320px]"}`}>
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-violet-500/0 blur-3xl transition duration-500 group-hover:bg-violet-500/10" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35"><span>{solution.index}</span><span>{solution.title}</span></div>
                  <div className="mt-24">
                    <h3 className="max-w-lg text-3xl font-semibold tracking-[-0.05em] md:text-4xl">{solution.headline}</h3>
                    <p className="mt-4 max-w-xl text-sm leading-6 text-white/45 md:text-base md:leading-7">{solution.description}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
