
import {
  Mail,
  MapPin,
  Download,
  ArrowUpRight,
  FileText,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { BrandIcon } from "@/components/ui/brand-icon";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { contact } from "@/data/contact";

export function Contact() {
  const availableResumes = contact.resumes.filter(
    (resume) => resume.available
  );

  return (
    <section
      id="contact"
      className="py-16 sm:py-24"
    >
      <Container>
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                09 / Contact
              </p>

              <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s build something meaningful.
              </h2>

              <p className="mt-5 max-w-lg leading-relaxed text-muted">
                I am open to software engineering
                opportunities, research collaborations,
                and academic discussions. Feel free to
                reach out if you would like to connect.
              </p>

              <div className="mt-7 flex items-center gap-2 text-sm text-muted">
                <MapPin
                  className="size-4 text-primary"
                  aria-hidden="true"
                />

                {contact.location}
              </div>

              {contact.email && (
                <>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-4 inline-block break-all font-medium text-primary hover:underline"
                  >
                    {contact.email}
                  </a>

                  <div className="mt-6 flex flex-wrap items-start gap-3">
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      <Mail className="size-4" />
                      Send an email
                    </a>

                    <CopyEmailButton
                      email={contact.email}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold">
                  Find me online
                </h3>

                <div className="mt-4 space-y-3">
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:bg-accent"
                  >
                    <BrandIcon brand="github" />

                    <span className="flex-1 text-sm font-medium">
                      GitHub
                    </span>

                    <ArrowUpRight className="size-4 text-muted" />
                  </a>

                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:bg-accent"
                  >
                    <BrandIcon brand="linkedin" />

                    <span className="flex-1 text-sm font-medium">
                      LinkedIn
                    </span>

                    <ArrowUpRight className="size-4 text-muted" />
                  </a>
                </div>
              </div>

              {availableResumes.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold">
                    Resume &amp; CV
                  </h3>

                  <div className="mt-4 space-y-3">
                    {availableResumes.map((resume) => (
                      <a
                        key={resume.id}
                        href={resume.href}
                        download
                        className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:bg-accent"
                      >
                        <FileText className="mt-1 size-5 shrink-0 text-primary" />

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold">
                            {resume.title}
                          </p>

                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {resume.description}
                          </p>
                        </div>

                        <Download className="mt-1 size-4 shrink-0 text-muted" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
