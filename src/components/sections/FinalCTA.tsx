import { Reveal } from "@/components/effects/Reveal";
import { PrimaryLink } from "@/components/ui/PrimaryLink";

export function FinalCTA() {
  return (
    <section id="contato" className="relative min-h-[78svh] py-28 md:py-40">
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(ellipse_at_bottom,rgba(124,58,237,.17),transparent_58%)]" />
      <div className="gdr-container relative z-10 flex min-h-[55svh] items-center justify-center text-center">
        <Reveal className="max-w-5xl">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" /> O próximo movimento
          </div>
          <h2 className="text-[clamp(3.2rem,7.2vw,7.6rem)] font-semibold leading-[.9] tracking-[-0.07em]">Sua próxima fase pode <span className="text-gradient">começar aqui.</span></h2>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/48 md:text-lg">Se existe uma oportunidade à frente, a GDR quer ajudar a transformá-la em direção, execução e resultado.</p>
          <div className="mt-9"><PrimaryLink href="mailto:contato@gdr.com.br?subject=Quero%20conversar%20com%20a%20GDR">Começar uma conversa</PrimaryLink></div>
          <p className="mt-5 text-xs text-white/25">Estratégia começa com uma boa conversa.</p>
        </Reveal>
      </div>
    </section>
  );
}
