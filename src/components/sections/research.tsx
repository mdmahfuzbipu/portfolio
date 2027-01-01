
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ResearchCard } from "@/components/ui/research-card";
import { research } from "@/data/research";

export function ResearchSection() {
  return (
    <section
      id="research"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          number="05"
          label="Research"
          title="Exploring intelligent systems."
          description="My research interests include efficient deep learning, computer vision, explainable artificial intelligence, and multimodal learning."
        />

        <div className="grid gap-5">
          {research.map((item) => (
            <ResearchCard
              key={item.slug}
              item={item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
