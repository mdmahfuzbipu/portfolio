import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  number,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-10 sm:mb-12", className)}>
      <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-primary">
        {number} / {label}
      </p>

      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
