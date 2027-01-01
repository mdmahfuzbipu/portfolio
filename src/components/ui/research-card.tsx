
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

import { Tag } from "@/components/ui/tag";
import type { Research } from "@/types/portfolio";

type ResearchCardProps = {
  item: Research;
};

export function ResearchCard({
  item,
}: ResearchCardProps) {
  return (
    <article className="interactive-card h-full rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
          <FileText
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <span className="text-xs font-medium uppercase tracking-wider text-primary">
          {item.category}
        </span>

        <Tag>{item.status}</Tag>
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
        {item.title}
      </h3>

      {item.venue && (
        <p className="mt-3 text-sm font-medium text-primary">
          {item.venue}
        </p>
      )}

      <p className="mt-4 max-w-3xl leading-relaxed text-muted">
        {item.summary}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {item.keywords.map((keyword) => (
          <Tag key={keyword}>{keyword}</Tag>
        ))}
      </div>

      <Link
        href={`/research/${item.slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
      >
        Research details
        <ArrowUpRight className="size-4" />
      </Link>
    </article>
  );
}
