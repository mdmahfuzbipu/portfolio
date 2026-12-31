
import { siGithub } from "simple-icons";

import { cn } from "@/lib/utils";

type BrandIconProps = {
  brand: "github";
  className?: string;
};

const brands = {
  github: siGithub,
};

export function BrandIcon({
  brand,
  className,
}: BrandIconProps) {
  const icon = brands[brand];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("size-5", className)}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}
