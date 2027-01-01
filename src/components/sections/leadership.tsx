
import {
  Users,
  ArrowUpRight,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { leadership } from "@/data/leadership";

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="border-b border-border py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          number="08"
          label="Leadership & involvement"
          title="Beyond the code."
          description="Contributing to student communities through technical mentorship, organizational leadership, and collaborative initiatives."
        />

        <div className="space-y-5">
          {leadership.map((item) => (
            <article
              key={item.id}
              className="interactive-card rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <Users
                    className="size-6"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {item.role}
                      </h3>

                      <p className="mt-1 font-medium text-primary">
                        {item.organization}
                      </p>
                    </div>

                    {item.period && (
                      <span className="text-sm text-muted">
                        {item.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 leading-relaxed text-muted">
                    {item.description}
                  </p>

                  <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                    {item.responsibilities.map(
                      (responsibility) => (
                        <li key={responsibility}>
                          {responsibility}
                        </li>
                      )
                    )}
                  </ul>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      Visit organization
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
