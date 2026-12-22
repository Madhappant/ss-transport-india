import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/portal/"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/portal/"],
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/portal/"],
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
        disallow: ["/portal/"],
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: ["/portal/"],
      },
      {
        userAgent: "Applebot",
        allow: "/",
        disallow: ["/portal/"],
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: ["/portal/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/portal/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
