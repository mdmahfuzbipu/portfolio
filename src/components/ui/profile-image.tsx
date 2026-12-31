
"use client";

import { useState } from "react";
import Image from "next/image";
import { UserRound } from "lucide-react";

import { profile } from "@/data/profile";

export function ProfileImage() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border bg-surface">
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted">
          <UserRound className="size-16" strokeWidth={1} />

          <span className="text-sm">
            Profile photograph
          </span>
        </div>
      ) : (
        <Image
          src={profile.images.portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="(max-width: 767px) 80vw, 360px"
          className="object-cover object-center"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}