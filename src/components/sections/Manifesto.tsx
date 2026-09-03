import { Reveal } from "@/components/effects/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const problems = [
  ["01", "Estratégia sem execução", "Grandes planos não significam nada quando permanecem no papel."],
  ["02", "Execução sem direção", "Fazer mais não significa avançar quando não existe clareza de prioridade."],
  ["03", "Crescimento sem estrutura", "Escalar sem sistema adiciona complexidade em vez de vantagem."],
];

export function Manifesto() {
  return (
    <section id="sobre" className="section-shell relative">
      <div className="gdr-container">
        <Reveal className="max-w-4xl">
          <SectionLabel>Não é sobre fazer mais</SectionLabel>
          <h2 className="text-[clamp(2.8rem,6vw,6.5rem)] font-semibold leading-[.95] tracking-[-0.065em]">É sobre fazer o que realmente <span className="text-white/35">move o negócio.</span></h2>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/50 md:text-lg">Empresas não ficam para trás por falta de ideias. Ficam para trás quando estratégia, execução e crescimento caminham em direções diferentes.</p>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3 md:mt-20">
          {problems.map(([index, title, text], itemIndex) => (
            <Reveal key={title} delay={itemIndex * 0.05}>
              <article className="glass min-h-[250px] rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15 md:p-8">
                <div className="mb-16 text-xs font-semibold tracking-[0.14em] text-violet-300/60">{index}</div>
                <h3 className="text-xl font-semibold tracking-[-0.035em]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/45">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
