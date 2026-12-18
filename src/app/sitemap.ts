import type { MetadataRoute } from "next";
import { KNOWLEDGE_ARTICLES } from "@/data/knowledge";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sstransport.in";
  const staticRoutes = [
    "",
    "/services",
    "/shippers",
    "/corridors",
    "/about",
    "/knowledge",
    "/updates",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const articleRoutes = KNOWLEDGE_ARTICLES.map((article) => ({
    url: `${baseUrl}/knowledge/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...articleRoutes];
}
