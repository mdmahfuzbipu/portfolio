
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type TagProps = ComponentProps<"span">;

export function Tag({
  children,
  className,
  ...props
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md",
        "border border-border bg-surface",
        "px-2.5 py-1 text-xs font-medium text-muted",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
