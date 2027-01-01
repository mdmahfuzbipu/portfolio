
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { ResearchSection } from "@/components/sections/research";
import { Container } from "@/components/ui/container";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Education />
      <Experience />
      <Projects />
      <ResearchSection />

      {/* Temporary section for the next phase */}
      <Container>
        <section id="contact" className="py-24">
          <h2 className="text-3xl font-semibold tracking-tight">
            Contact
          </h2>

          <p className="mt-4 text-muted">
            Contact information is coming soon.
          </p>
        </section>
      </Container>
    </main>
  );
}
