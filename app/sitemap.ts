import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://www.didaktiker.info";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-09-01");

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/impressum`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/datenschutz`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
