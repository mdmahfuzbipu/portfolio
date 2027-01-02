
import { TechnologyIcon } from "@/components/ui/technology-icon";
import type { SkillCategory } from "@/types/portfolio";

type SkillCardProps = {
  category: SkillCategory;
};

export function SkillCard({ category }: SkillCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <h3 className="text-xl font-semibold tracking-tight">
        {category.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {category.description}
      </p>

      <div className="mt-6 flex flex-wrap content-start items-start gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className="inline-flex h-auto max-w-full items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium"
          >
            {skill.icon && (
              <TechnologyIcon
                name={skill.icon}
                className="size-4 shrink-0 text-primary"
              />
            )}

            {skill.name}
          </span>
        ))}
      </div>
    </article>
  );
}
