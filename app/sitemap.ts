import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { asyncUiArticle } from "@/content/async-ui-article";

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
    {
      url: absoluteUrl(asyncUiArticle.slug),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/react-page-slow-database-query-bottleneck"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/structuring-full-stack-react-apps-for-speed"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/react-ui-buggy-remembers-too-much"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/lighthouse-score-green-website-feels-slow"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/authentication-is-a-lifecycle-not-a-login-screen"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];
}
