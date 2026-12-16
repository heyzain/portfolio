import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastModified until genuine per-page content revision dates are tracked.
  // Rebuilding the app does not mean every page's content has changed.

  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/projects"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/projects/zentrix"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/projects/linkvault"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/writing"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...articles.map((article) => ({
      url: absoluteUrl(article.slug),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
