
import Image from "next/image";
import { Code2 } from "lucide-react";

import { cn } from "@/lib/utils";

type ShowcaseImageProps = {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
};

export function ShowcaseImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ShowcaseImageProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden bg-accent",
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-primary">
          <Code2
            className="size-12"
            strokeWidth={1}
            aria-hidden="true"
          />

          <span className="text-sm font-medium">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
