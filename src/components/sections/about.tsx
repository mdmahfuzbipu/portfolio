
import { Brain, Code2, Users } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/data/about";

const interestIcons = {
  software: Code2,
  research: Brain,
  leadership: Users,
};

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <div id="about-heading">
          <SectionHeading
            number="01"
            label="About me"
            title="Curiosity into practice."
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          {/* Personal introduction */}
          <div className="space-y-5">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Professional interests */}
          <div className="space-y-4">
            {about.interests.map((interest) => {
              const Icon = interestIcons[interest.id];

              return (
                <article
                  key={interest.id}
                  className="flex gap-4 rounded-xl border border-border bg-surface p-5"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon
                      className="size-5"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {interest.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {interest.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
