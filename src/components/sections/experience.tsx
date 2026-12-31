
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <div id="experience-heading">
          <SectionHeading
            number="03"
            label="Experience"
            title="Learning through doing."
            description="Practical experience in software development, collaboration, and technical problem-solving."
          />
        </div>

        <ol className="relative ml-2 space-y-10 border-l border-border sm:ml-4">
          {experiences.map((experience) => (
            <li
              key={experience.id}
              className="relative pl-7 sm:pl-10"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-primary ring-4 ring-background"
              />

              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays
                    className="size-4"
                    aria-hidden="true"
                  />
                  {experience.period}
                </span>

                <Tag>{experience.type}</Tag>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                {experience.role}
              </h3>

              <p className="mt-2 flex items-center gap-2 font-medium text-primary">
                <BriefcaseBusiness
                  className="size-4"
                  aria-hidden="true"
                />
                {experience.organization}
              </p>

              <p className="mt-5 max-w-3xl leading-relaxed text-muted">
                {experience.description}
              </p>

              <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <Tag key={technology}>{technology}</Tag>
                ))}
              </div>

              {experience.project && (
                <a
                  href={experience.project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  View {experience.project.name}
                  <ArrowUpRight
                    className="size-4"
                    aria-hidden="true"
                  />
                </a>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
