import { CursorGlow } from "@/components/effects/CursorGlow";
import { PlanetScene } from "@/components/effects/PlanetScene";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Method } from "@/components/sections/Method";
import { Outcomes } from "@/components/sections/Outcomes";
import { Shift } from "@/components/sections/Shift";
import { Solutions } from "@/components/sections/Solutions";

export default function Home() {
  return (
    <>
      <PlanetScene />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10 overflow-clip">
        <Hero />
        <Manifesto />
        <Shift />
        <Solutions />
        <Method />
        <Outcomes />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
