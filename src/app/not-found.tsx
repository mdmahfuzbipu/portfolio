
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main   id="main-content" tabIndex={-1} className="flex min-h-[70vh] items-center py-16">
      <Container className="text-center">
        <p className="font-mono text-6xl font-bold text-primary sm:text-8xl">
          404
        </p>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight">
          Page not found.
        </h1>

        <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
          The page you are looking for may have been moved,
          removed, or does not exist.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <ArrowLeft className="size-4" />
          Return to homepage
        </Link>
      </Container>
    </main>
  );
}
