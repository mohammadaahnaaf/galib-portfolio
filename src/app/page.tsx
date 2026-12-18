import { workSections } from "@/data/work";
import { SmokeBackground } from "@/components/motion/SmokeBackground";
import { About } from "@/components/sections/About";
import { Contact, Footer } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { JumpBar } from "@/components/sections/JumpBar";
import { Nav } from "@/components/sections/Nav";
import { Services } from "@/components/sections/Services";
import { Showreel } from "@/components/sections/Showreel";
import { WorkSection } from "@/components/work/WorkSection";

export default function Home() {
  return (
    <>
      <SmokeBackground />
      <Nav />
      <main>
        <Hero />
        <Showreel />
        <JumpBar />
        {workSections.map((s) => (
          <WorkSection key={s.id} section={s} />
        ))}
        <Experience />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
