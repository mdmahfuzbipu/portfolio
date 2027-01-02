
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillCard } from "@/components/ui/skill-card";
import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/motion/reveal";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          number="06"
          label="Technical skills"
          title="Tools I work with."
          description="Technologies and tools I have used across software development, academic research, and collaborative projects."
        />

        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => (
            <Reveal
            key={category.id}
            delay={(index % 3) * 0.08}
            className="flex min-w-0 flex-col"
            >
            <SkillCard category={category} />
            </Reveal>
        ))}
        </div>
      </Container>
    </section>
  );
}
