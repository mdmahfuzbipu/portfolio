
import { Award, GraduationCap } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { education } from "@/data/education";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <div id="education-heading">
          <SectionHeading
            number="02"
            label="Education"
            title="Academic foundation."
            description="The academic experiences that shaped my technical interests and approach to problem-solving."
          />
        </div>

        <div className="space-y-5">
          {education.map((item) => (
            <article
              key={item.id}
              className="interactive-card rounded-2xl border border-border bg-surface p-5 sm:p-8"
            >
              <div className="flex items-start gap-4 sm:gap-6">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary sm:size-14">
                  <GraduationCap
                    className="size-6"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-primary sm:text-base">
                    {item.institution}
                  </p>

                  <p className="mt-2 text-sm text-muted">
                    {item.period}
                  </p>

                  <p className="mt-4 font-semibold">
                    {item.result}
                  </p>

                  {item.recognition && (
                    <div className="mt-4 flex items-start gap-2 text-sm text-muted">
                      <Award
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />

                      <span>{item.recognition}</span>
                    </div>
                  )}
                </div>
              </div>

              {item.coursework &&
                item.coursework.length > 0 && (
                  <div className="mt-6 border-t border-border pt-6">
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                      Selected coursework
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <Tag key={course}>{course}</Tag>
                      ))}
                    </div>
                  </div>
                )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
