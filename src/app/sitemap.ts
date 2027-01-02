
import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { research } from "@/data/research";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  if (!baseUrl) {
    return [];
  }

  const projectPages: MetadataRoute.Sitemap = projects.map(
    (project) => ({
      url: new URL(
        `/projects/${project.slug}`,
        baseUrl
      ).toString(),
    })
  );

  const researchPages: MetadataRoute.Sitemap = research.map(
    (item) => ({
      url: new URL(
        `/research/${item.slug}`,
        baseUrl
      ).toString(),
    })
  );

  return [
    {
      url: new URL("/", baseUrl).toString(),
    },
    ...projectPages,
    ...researchPages,
  ];
}
