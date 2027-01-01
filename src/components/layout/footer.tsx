
import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { Container } from "@/components/ui/container";
import { BrandIcon } from "@/components/ui/brand-icon";
import { contact } from "@/data/contact";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-8">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="text-lg font-bold tracking-tight"
            >
              Mahfuz<span className="text-primary">Hossain</span>
            </Link>

            <p className="mt-2 text-sm text-muted">
              &copy; {year} Md. Mahfuz Hossain.
            </p>

          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-primary"
            >
              <BrandIcon brand="github" />
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted transition-colors hover:text-primary"
            >
              <BrandIcon brand="linkedin" />
            </a>

            <a
              href="#top"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
            >
              Back to top
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
