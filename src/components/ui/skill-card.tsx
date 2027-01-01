
import { TechnologyIcon } from "@/components/ui/technology-icon";
import type { SkillCategory } from "@/types/portfolio";

type SkillCardProps = {
  category: SkillCategory;
};

export function SkillCard({
  category,
}: SkillCardProps) {
  return (
    <article className="interactive-card h-full rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <h3 className="text-xl font-semibold tracking-tight">
        {category.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {category.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2 h-full">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium"
          >
            {skill.icon && (
              <TechnologyIcon
                name={skill.icon}
                className="text-primary"
              />
            )}

            {skill.name}
          </span>
        ))}
      </div>
    </article>
  );
}
