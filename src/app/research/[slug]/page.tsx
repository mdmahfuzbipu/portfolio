import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Tag } from "@/components/ui/tag";
import { ShowcaseImage } from "@/components/ui/showcase-image";
import {
  research,
  getResearchBySlug,
} from "@/data/research";

type ResearchPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return research.map((item) => ({
    slug: item.slug,
  }));
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const item = getResearchBySlug(slug);

  if (!item) {
    return {
      title: "Research Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = siteConfig.url
    ? new URL(`/research/${item.slug}`, siteConfig.url)
    : undefined;

  return {
    title: item.title,
    description: item.summary,

    alternates: url
      ? {
          canonical: url,
        }
      : undefined,

    openGraph: {
      type: "website",
      title: item.title,
      description: item.summary,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url,
    },

    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.summary,
    },
  };
}

export default async function ResearchPage({
  params,
}: ResearchPageProps) {
  const { slug } = await params;
  const item = getResearchBySlug(slug);

  if (!item) {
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
          href="/#research"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to research
        </Link>

        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              {item.category} / {item.year}
            </p>

            <Tag>{item.status}</Tag>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {item.title}
          </h1>

          {item.venue && (
            <p className="mt-5 font-medium text-primary">
              {item.venue}
            </p>
          )}

          <p className="mt-6 text-lg leading-relaxed text-muted">
            {item.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {item.keywords.map((keyword) => (
              <Tag key={keyword}>{keyword}</Tag>
            ))}
          </div>
        </header>

        {item.image && (
          <ShowcaseImage
            src={item.image}
            alt={`Research figure for ${item.title}`}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="mt-10 rounded-2xl border border-border"
            fit="contain"
          />
        )}

        <div className="mt-14 space-y-12">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Research background
            </h2>

            <p className="mt-4 leading-relaxed text-muted">
              {item.background}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Methodology
            </h2>

            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
              {item.methodology.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Findings and contributions
            </h2>

            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
              {item.findings.map((finding) => (
                <li key={finding}>{finding}</li>
              ))}
            </ul>
          </section>

          {(item.repository || item.doi) && (
            <section>
              <h2 className="text-2xl font-semibold tracking-tight">
                Research resources
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">
                {item.repository && (
                  <a
                    href={item.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium hover:bg-accent"
                  >
                    Research repository
                    <ArrowUpRight className="size-4" />
                  </a>
                )}

                {item.doi && (
                  <a
                    href={`https://doi.org/${item.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium hover:bg-accent"
                  >
                    Reproducibility materials
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>
            </section>
          )}
        </div>

        <div className="mt-14 border-t border-border pt-8">
          <Link
            href="/#research"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-4" />
            Explore other research
          </Link>
        </div>
      </Container>
    </main>
  );
}
