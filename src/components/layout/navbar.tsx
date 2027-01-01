
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { usePathname } from "next/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { profile } from "@/data/profile";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#projects" },
  { label: "Research", href: "/#research" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];


const sectionIds = [
  "hero",
  "about",
  "projects",
  "research",
  "skills",
  "contact",
] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
    
    
    const pathname = usePathname();

    const activeSection = useActiveSection(
    sectionIds,
    pathname === "/"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex h-18 items-center justify-between"
        >
          <Link
            href="/"
            aria-label={`${profile.name} — Home`}
            onClick={() => setIsOpen(false)}
            className="text-2xl font-bold tracking-tighter"
          >
            Mahfuz<span className="text-primary">Hossain</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((link) => {
            const isActive =
                activeSection === link.href.split("#")[1];

            return (
                <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                    "relative text-sm font-medium transition-colors",
                    "hover:text-primary",
                    isActive
                    ? "text-primary"
                    : "text-muted"
                )}
                >
                {link.label}

                {isActive && (
                    <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-primary"
                    />
                )}
                </Link>
            );
            })}

          </div>

          {/* Navigation controls */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              aria-label={
                isOpen ? "Close navigation" : "Open navigation"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((previous) => !previous)}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border hover:bg-accent md:hidden"
            >
              {isOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          hidden={!isOpen}
          className="border-t border-border py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted hover:bg-accent hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </header>
  );
}