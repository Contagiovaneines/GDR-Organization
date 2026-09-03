"use client";

import { motion, useReducedMotion } from "motion/react";

const words = ["ESTRATÉGIA", "TECNOLOGIA", "PERFORMANCE", "CRIATIVIDADE", "GROWTH"];

export function Marquee() {
  const reduce = useReducedMotion();
  const content = [...words, ...words, ...words];
  return (
    <div className="relative z-10 overflow-hidden border-y border-white/[0.07] bg-black/10 py-6 backdrop-blur-sm">
      <motion.div
        className="flex w-max gap-7 whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-33.333%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {content.map((word, index) => (
          <div key={`${word}-${index}`} className="flex items-center gap-7">
            <span className="text-[clamp(2.7rem,6vw,6.8rem)] font-semibold tracking-[-0.065em] text-white/[0.085]">{word}</span>
            <span className="text-xl text-violet-400/65">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
