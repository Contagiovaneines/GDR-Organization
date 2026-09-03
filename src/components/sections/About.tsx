import { Reveal } from "@/components/effects/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { values } from "@/data/site";

export function About() {
  return (
    <section className="section-shell relative">
      <div className="gdr-container">
        <Reveal>
          <div className="glass rounded-[34px] p-7 md:p-12 lg:p-16">
            <div className="grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
              <div>
                <SectionLabel>Quem somos</SectionLabel>
                <h2 className="text-[clamp(2.8rem,5.3vw,5.7rem)] font-semibold leading-[.95] tracking-[-0.065em]">Construímos negócios pensando no <span className="text-gradient">próximo movimento.</span></h2>
                <p className="mt-7 max-w-2xl text-base leading-7 text-white/48">A GDR parte de uma convicção simples: boas ideias se tornam extraordinárias quando encontram estratégia, execução e pessoas capazes de fazê-las acontecer.</p>
              </div>
              <div className="grid content-end gap-4">
                <div className="rounded-[24px] border border-white/[0.08] bg-black/15 p-6">
                  <div className="text-[10px] uppercase tracking-[.18em] text-white/30">Missão</div>
                  <p className="mt-4 text-lg leading-7 text-white/75">Transformar oportunidades em crescimento através de estratégia e execução.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {values.map((value) => <span key={value} className="rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-xs text-white/45">{value}</span>)}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
