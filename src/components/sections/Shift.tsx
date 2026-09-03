import { Reveal } from "@/components/effects/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Shift() {
  return (
    <section className="section-shell relative">
      <div className="gdr-container">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[34px] p-7 md:p-12 lg:p-16">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
            <div className="relative grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
              <div>
                <SectionLabel>Uma nova perspectiva</SectionLabel>
                <h2 className="text-[clamp(2.7rem,5vw,5.5rem)] font-semibold leading-[.94] tracking-[-0.06em]">Crescimento não é um evento. <span className="text-gradient">É um sistema.</span></h2>
              </div>
              <div className="space-y-4 text-base leading-7 text-white/50">
                <p>Estratégia define para onde ir. Dados mostram onde estamos. Criatividade abre novas possibilidades.</p>
                <p className="font-medium text-white/85">Execução transforma tudo isso em realidade. A GDR conecta os quatro.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
