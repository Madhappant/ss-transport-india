import type { MetadataRoute } from "next";
import { KNOWLEDGE_ARTICLES } from "@/data/knowledge";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const CONTENT_LAST_MODIFIED = "2026-12-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const staticRoutes = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "/services", priority: 0.9, freq: "weekly" as const },
    { path: "/shippers", priority: 0.85, freq: "weekly" as const },
    { path: "/corridors", priority: 0.9, freq: "weekly" as const },
    { path: "/faq", priority: 0.85, freq: "monthly" as const },
    { path: "/about", priority: 0.8, freq: "monthly" as const },
    { path: "/knowledge", priority: 0.8, freq: "weekly" as const },
    { path: "/updates", priority: 0.7, freq: "weekly" as const },
    { path: "/contact", priority: 0.9, freq: "monthly" as const },
  ].map((route) => ({
    url: `${baseUrl}${route.path}/`,
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: route.freq,
    priority: route.priority,
  }));

  const articleRoutes = KNOWLEDGE_ARTICLES.map((article) => ({
    url: `${baseUrl}/knowledge/${article.slug}/`,
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
