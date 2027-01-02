
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { ResearchSection } from "@/components/sections/research";
import { Skills } from "@/components/sections/skills";
import { Achievements } from "@/components/sections/achievements";
import { LeadershipSection } from "@/components/sections/leadership";
import { Contact } from "@/components/sections/contact";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { StructuredData } from "@/components/seo/structured-data";


export const metadata: Metadata = {
  alternates: siteConfig.url
    ? {
        canonical: new URL("/", siteConfig.url),
      }
    : undefined,

  openGraph: {
    type: "website",
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
  },
};


export default function Home() {
  return (
    <>
      <StructuredData />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <ResearchSection />
        <Skills />
        <Achievements />
        <LeadershipSection />
        <Contact />
      </main>
    </>
  );
}
