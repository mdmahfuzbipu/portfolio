
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Award } from "lucide-react";

import { Container } from "@/components/ui/container";
import { ShowcaseImage } from "@/components/ui/showcase-image";
import { Tag } from "@/components/ui/tag";
import { BrandIcon } from "@/components/ui/brand-icon";
import {
  projects,
  getProjectBySlug,
} from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = siteConfig.url
    ? new URL(`/projects/${project.slug}`, siteConfig.url)
    : undefined;

  return {
    title: project.title,
    description: project.summary,

    alternates: url
      ? {
          canonical: url,
        }
      : undefined,

    openGraph: {
      type: "website",
      title: project.title,
      description: project.summary,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url,
    },

    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main
    id="main-content"
    tabIndex={-1}
    className="py-12 sm:py-20"
    >
      <Container className="max-w-5xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to selected work
        </Link>

        <header className="mt-10">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Project case study / {project.category}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            {project.summary}
          </p>

          {project.role && (
            <p className="mt-4 font-medium">
              {project.role}
            </p>
          )}

          {project.achievement && (
            <div className="mt-4 flex items-center gap-2 font-medium text-primary">
              <Award className="size-5 shrink-0" />
              {project.achievement}
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <Tag key={technology}>{technology}</Tag>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <BrandIcon brand="github" />
              View source code
            </a>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-5 text-sm font-medium hover:bg-accent"
              >
                Live demo
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </header>

        <ShowcaseImage
        src={project.image}
        alt={project.title}
        sizes="(max-width: 1024px) 100vw, 1024px"
        className="mt-10 rounded-2xl border border-border"
        fit="contain"
        />

        <div className="mt-14 space-y-12">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Project overview
            </h2>

            <p className="mt-4 leading-relaxed text-muted">
              {project.description}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              The problem
            </h2>

            <p className="mt-4 leading-relaxed text-muted">
              {project.problem}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Our solution
            </h2>

            <p className="mt-4 leading-relaxed text-muted">
              {project.solution}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Key features
            </h2>

            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-14 border-t border-border pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-4" />
            Explore other projects
          </Link>
        </div>
      </Container>
    </main>
  );
}
