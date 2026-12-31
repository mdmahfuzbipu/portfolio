
import { ArrowUpRight, Code2, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12">
      <header className="flex items-center justify-between border-b border-border pb-6">
        <span className="text-xl font-bold tracking-tight">
          mh.
        </span>

        <ThemeToggle />
      </header>

      <section className="space-y-6 py-16">
        <p className="font-mono text-sm font-medium text-primary">
          DESIGN SYSTEM / VERSION 01
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Md. Mahfuz Hossain.
        </h1>

        <h2 className="text-xl font-medium text-muted sm:text-2xl">
          Software Developer & Researcher
        </h2>

        <p className="max-w-xl leading-relaxed text-muted">
          Building practical software solutions, exploring artificial
          intelligence, and solving real-world problems through technology.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button>
            Primary Button
            <ArrowUpRight className="size-4" />
          </Button>

          <Button variant="outline">
            <Code2 className="size-4" />
            Outline Button
          </Button>

          <Button variant="ghost">
            <Mail className="size-4" />
            Ghost Button
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <h3 className="text-lg font-semibold">Software Engineering</h3>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            Backend development, web applications, APIs, and practical
            software solutions.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <h3 className="text-lg font-semibold">Artificial Intelligence</h3>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            Deep learning, computer vision, explainable AI, and
            multimodal research.
          </p>
        </div>
      </section>

      <footer className="mt-16 border-t border-border py-6 text-sm text-muted">
        Portfolio development — design system testing.
      </footer>
    </main>
  );
}
