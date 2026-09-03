import { Reveal } from "@/components/effects/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { outcomes } from "@/data/site";

export function Outcomes() {
  return (
    <section id="resultados" className="section-shell relative">
      <div className="gdr-container">
        <Reveal className="max-w-4xl">
          <SectionLabel>Resultados que importam</SectionLabel>
          <h2 className="text-[clamp(2.8rem,5.7vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em]">Menos vaidade. <span className="text-white/35">Mais impacto.</span></h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/45">A prova social final deve usar dados reais da GDR. Enquanto isso, a estrutura comunica os três tipos de impacto que orientam o trabalho.</p>
        </Reveal>
        <div className="mt-14 overflow-hidden rounded-[30px] border border-white/[0.08] bg-black/10 backdrop-blur-md md:mt-20">
          {outcomes.map(([label, title, text], index) => (
            <Reveal key={label}>
              <div className={`grid gap-5 p-7 md:grid-cols-[.35fr_.65fr_1fr] md:items-center md:p-9 ${index > 0 ? "border-t border-white/[0.08]" : ""}`}>
                <span className="text-[10px] font-semibold tracking-[.2em] text-violet-300/55">{label}</span>
                <h3 className="text-xl font-semibold tracking-[-0.035em] md:text-2xl">{title}</h3>
                <p className="text-sm leading-6 text-white/40 md:text-base">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
