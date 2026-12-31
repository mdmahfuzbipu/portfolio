
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Container } from "@/components/ui/container";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Education />
      <Experience />

      {/* Temporary sections for upcoming phases */}
      <Container>
        <section
          id="projects"
          className="border-b border-border py-24"
        >
          <h2 className="text-3xl font-semibold tracking-tight">
            Selected work
          </h2>

          <p className="mt-4 text-muted">
            Project case studies are under development.
          </p>
        </section>

        <section
          id="research"
          className="border-b border-border py-24"
        >
          <h2 className="text-3xl font-semibold tracking-tight">
            Research
          </h2>

          <p className="mt-4 text-muted">
            Research contributions are under development.
          </p>
        </section>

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
