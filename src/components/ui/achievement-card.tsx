
import {
  GraduationCap,
  Code,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

import type { Achievement } from "@/types/portfolio";

const categoryIcons = {
  academic: GraduationCap,
  programming: Code,
  project: Trophy,
};

type AchievementCardProps = {
  achievement: Achievement;
};

export function AchievementCard({
  achievement,
}: AchievementCardProps) {
  const Icon = categoryIcons[achievement.category];

  return (
    <article className="interactive-card h-full flex flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
          <Icon
            className="size-6"
            aria-hidden="true"
          />
        </div>

        <span className="font-mono text-sm text-muted">
          {achievement.year}
        </span>
      </div>

      {achievement.highlight && (
        <p className="mt-5 text-sm font-semibold text-primary">
          {achievement.highlight}
        </p>
      )}

      <h3 className="mt-2 text-xl font-semibold tracking-tight">
        {achievement.title}
      </h3>

      <p className="mt-2 text-sm text-muted">
        {achievement.organization}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        {achievement.description}
      </p>

      {achievement.certificate && (
        <div className="mt-auto pt-6">
          <a
            href={achievement.certificate}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View certificate
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      )}
    </article>
  );
}
