
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";

import { BrandIcon } from "@/components/ui/brand-icon";
import { ShowcaseImage } from "@/components/ui/showcase-image";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article
      className={cn(
        "interactive-card group flex flex-col overflow-hidden rounded-2xl",
        "border border-border bg-surface",
        project.featured && "md:col-span-2 lg:grid lg:grid-cols-2"
      )}
    >
      <ShowcaseImage
        src={project.image}
        alt={project.title}
        className={cn(
          project.featured && "lg:aspect-auto lg:min-h-80"
        )}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          {project.category}
        </p>

        <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {project.summary}
        </p>

        {project.achievement && (
          <div className="mt-4 flex items-start gap-2 text-sm font-medium text-primary">
            <Award
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />

            {project.achievement}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View case study
            <ArrowUpRight className="size-4" />
          </Link>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="text-muted transition-colors hover:text-primary"
          >
            <BrandIcon brand="github" />
          </a>
        </div>
      </div>
    </article>
  );
}
