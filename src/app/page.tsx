
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { ResearchSection } from "@/components/sections/research";
import { Skills } from "@/components/sections/skills";
import { Achievements } from "@/components/sections/achievements";
import { LeadershipSection } from "@/components/sections/leadership";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <ResearchSection />
      <Skills />
      <Achievements />
      <LeadershipSection />
      <Contact />
    </main>
  );
}
