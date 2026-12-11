import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-09-01");

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}/hero-image.png`,
        `${SITE_URL}/path-of-mastery.png`,
        `${SITE_URL}/learning.png`,
      ],
      alternates: {
        languages: {
          "de-DE": SITE_URL,
        },
      },
    },
    {
      url: `${SITE_URL}/impressum`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          "de-DE": `${SITE_URL}/impressum`,
        },
      },
    },
    {
      url: `${SITE_URL}/datenschutz`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          "de-DE": `${SITE_URL}/datenschutz`,
        },
      },
    },
  ];
}
