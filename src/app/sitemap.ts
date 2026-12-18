import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${siteUrl}/hero.jpg`, `${siteUrl}/opengraph-image`],
    },
    {
      url: `${siteUrl}/auth`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
