"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { methodSteps } from "@/data/site";

export function Method() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 75%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} id="metodo" className="section-shell relative">
      <div className="gdr-container grid gap-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>O método GDR</SectionLabel>
          <h2 className="text-[clamp(2.8rem,5vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.065em]">Da complexidade à clareza.</h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/45">Um sistema simples para alinhar direção, execução e aprendizado sem transformar crescimento em caos.</p>
        </div>
        <div className="relative pl-9 md:pl-12">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 md:left-[9px]" />
          {!reduce && <motion.div style={{ height }} className="absolute left-[7px] top-0 w-px bg-gradient-to-b from-violet-400 via-sky-400 to-white/60 md:left-[9px]" />}
          <div className="space-y-4">
            {methodSteps.map(([index, title, text]) => (
              <article key={index} className="glass relative min-h-[180px] rounded-[28px] p-6 md:p-8">
                <span className="absolute -left-[38px] top-8 h-3 w-3 rounded-full border-2 border-[#050507] bg-violet-300 shadow-[0_0_18px_rgba(167,139,250,.65)] md:-left-[46px]" />
                <div className="text-[11px] font-semibold tracking-[.16em] text-white/35">{index}</div>
                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.04em]">{title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/45 md:text-base">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
