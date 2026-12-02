import type { MetadataRoute } from "next";
import { SITE_URL, YARD_PATH } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-02");

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${YARD_PATH}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
