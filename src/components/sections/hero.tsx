
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

import { Container } from "@/components/ui/container";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ProfileImage } from "@/components/ui/profile-image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-[1.5fr_1fr] lg:gap-20">
          {/* Introduction */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted">
              <span className="size-2 rounded-full bg-emerald-500" />

              {profile.availability}
            </div>

            <p className="mb-3 text-base font-medium text-primary sm:text-lg">
              Hello, I&apos;m
            </p>

            <h1
              id="hero-heading"
              className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {profile.name}
              <span className="text-primary">.</span>
            </h1>

            <h2 className="mt-5 text-xl font-medium tracking-tight text-primary sm:text-2xl">
              {profile.title}
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.description}
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4" />
              {profile.location}
            </div>

            {/* Call-to-action links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore my work
                <ArrowUpRight className="size-4" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 text-sm font-medium transition-colors hover:bg-accent"
              >
                Get in touch
              </Link>
            </div>

            {/* Professional links */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                <BrandIcon brand="github" />
                GitHub
              </a>

              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          {/* Profile photograph */}
          <div className="mx-auto w-full max-w-[320px] md:max-w-[360px]">
            <ProfileImage />

            <p className="mt-4 text-center font-mono text-xs text-muted">
              Engineering · Research · Innovation
            </p>
          </div>
        </div>

        {/* Selected credentials */}
        <div className="mt-14 grid grid-cols-3 gap-4 border-y border-border py-7 sm:mt-20 sm:gap-8">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xl font-bold tracking-tight sm:text-3xl">
                {stat.value}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/#about"
            className="inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-primary"
          >
            Scroll to explore
            <ArrowDown className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}