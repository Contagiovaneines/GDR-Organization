"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

const stars = Array.from({ length: 44 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  size: index % 7 === 0 ? 2 : 1,
  opacity: 0.18 + ((index * 13) % 40) / 100,
}));

export function PlanetScene() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 65, damping: 24, mass: 0.5 });
  const y = useTransform(progress, [0, 1], ["-10vh", "42vh"]);
  const x = useTransform(progress, [0, 0.5, 1], ["16vw", "5vw", "-14vw"]);
  const scale = useTransform(progress, [0, 0.55, 1], [0.92, 1.08, 1.34]);
  const rotate = useTransform(progress, [0, 1], [-5, 9]);
  const starY = useTransform(progress, [0, 1], ["0vh", "13vh"]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050507]">
      <motion.div style={reduce ? undefined : { y: starY }} className="absolute inset-[-12%]">
        {stars.map((star, index) => (
          <span key={index} className="absolute rounded-full bg-white" style={{ left: star.left, top: star.top, width: star.size, height: star.size, opacity: star.opacity }} />
        ))}
      </motion.div>
      <div className="absolute left-[42%] top-[16%] h-[58vw] w-[58vw] min-h-[460px] min-w-[460px] rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="absolute right-[-12%] top-[4%] h-[40vw] w-[40vw] rounded-full bg-sky-500/[0.045] blur-[110px]" />
      <motion.div
        style={reduce ? undefined : { x, y, scale, rotate }}
        className="planet-shadow absolute right-[-29vw] top-[0vh] h-[92vw] w-[92vw] min-h-[680px] min-w-[680px] max-h-[1420px] max-w-[1420px] md:right-[-22vw] lg:right-[-15vw]"
      >
        <Image src="/planet.svg" alt="" fill priority sizes="(max-width: 768px) 140vw, 90vw" className="object-contain" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,7,.05),rgba(5,5,7,.2)_65%,#050507_98%)]" />
    </div>
  );
}
