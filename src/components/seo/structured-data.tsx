
import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";

export function StructuredData() {
  if (!siteConfig.url) {
    return null;
  }

  const websiteUrl = new URL(
    "/",
    siteConfig.url
  ).toString();

  const personId = `${websiteUrl}#person`;
  const websiteId = `${websiteUrl}#website`;

  const structuredData = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Person",
        "@id": personId,

        name: profile.name,
        url: websiteUrl,
        description: siteConfig.description,

        image: new URL(
          profile.images.portrait,
          websiteUrl
        ).toString(),

        jobTitle: profile.title,

        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profile.education.university,
        },

        sameAs: [
          siteConfig.links.github,
          siteConfig.links.linkedin,
        ],

        knowsAbout: [
          "Software Development",
          "Python",
          "Django",
          "Artificial Intelligence",
          "Machine Learning",
          "Computer Vision",
          "Knowledge Distillation",
          "Explainable Artificial Intelligence",
        ],
      },

      {
        "@type": "WebSite",
        "@id": websiteId,

        name: siteConfig.name,
        url: websiteUrl,
        description: siteConfig.description,

        inLanguage: "en",

        publisher: {
          "@id": personId,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          structuredData
        ).replace(/</g, "\\u003c"),
      }}
    />
  );
}
