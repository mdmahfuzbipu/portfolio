
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          number="04"
          label="Selected work"
          title="Built to solve real problems."
          description="A selection of software projects developed through practical problem-solving and collaborative engineering."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
