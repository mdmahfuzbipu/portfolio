
"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyEmailButtonProps = {
  email: string;
};

type CopyStatus = "idle" | "copied" | "error";

export function CopyEmailButton({
  email,
}: CopyEmailButtonProps) {
  const [status, setStatus] =
    useState<CopyStatus>("idle");

  const timeoutRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("idle");
    }, 2500);
  }

  return (
    <div>
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border px-5 text-sm font-medium transition-colors hover:bg-accent"
      >
        {status === "copied" ? (
          <Check className="size-4" />
        ) : (
          <Copy className="size-4" />
        )}

        {status === "copied"
          ? "Copied!"
          : "Copy email"}
      </button>

      <p
        role="status"
        className={
          status === "error"
            ? "mt-2 text-sm text-muted"
            : "sr-only"
        }
      >
        {status === "copied"
          ? "Email address copied to clipboard."
          : status === "error"
            ? "Unable to copy. Please copy the email address manually."
            : ""}
      </p>
    </div>
  );
}
