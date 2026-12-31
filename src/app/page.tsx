
import { Hero } from "@/components/sections/hero";
import { Container } from "@/components/ui/container";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Temporary sections for navigation testing */}
      <Container>
        <section id="about" className="border-b border-border py-24">
          <h2 className="text-3xl font-semibold tracking-tight">
            About me
          </h2>
          <p className="mt-4 text-muted">
            Coming in the next development phase.
          </p>
        </section>

        <section id="projects" className="border-b border-border py-24">
          <h2 className="text-3xl font-semibold tracking-tight">
            Selected work
          </h2>
          <p className="mt-4 text-muted">
            Project case studies are under development.
          </p>
        </section>

        <section id="research" className="border-b border-border py-24">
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