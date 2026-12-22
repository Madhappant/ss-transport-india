import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import type { FaqEntry } from "@/data/faq";

export const DEFAULT_SITE_URL = "https://madhappant.github.io/ss-transport-india";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

export function getBasePath(): string {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return raw.replace(/\/+$/, "");
}

export function canonicalFor(path: string): string {
  const siteUrl = getSiteUrl();
  if (!path || path === "/") {
    return `${siteUrl}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}

export function absoluteAssetUrl(publicPath: string): string {
  const normalized = publicPath.startsWith("/") ? publicPath : `/${publicPath}`;
  return `${getSiteUrl()}${normalized}`;
}

export const DEFAULT_OG_IMAGE = "/images/og/ss-transport-og.jpg";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noIndex?: boolean;
  ogType?: "website" | "article";
  ogImage?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
}: BuildMetadataOptions): Metadata {
  const canonical = canonicalFor(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${BRAND.name}`;
  const imageUrl = absoluteAssetUrl(ogImage);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: ogType,
      locale: "en_IN",
      siteName: BRAND.name,
      title: fullTitle,
      description,
      url: canonical,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "S S Transport BharatBenz closed container and flatbed freight fleet from Mettur Dam, Salem",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function organizationId(): string {
  return `${getSiteUrl()}/#organization`;
}

export function websiteId(): string {
  return `${getSiteUrl()}/#website`;
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        additionalType: "https://en.wikipedia.org/wiki/Freight_transport",
        "@id": organizationId(),
        name: BRAND.name,
        alternateName: ["S.S TRANSPORT", "SS Transport Mettur"],
        url: `${siteUrl}/`,
        logo: absoluteAssetUrl("/images/brand/ss-logo-full.png"),
        image: absoluteAssetUrl(DEFAULT_OG_IMAGE),
        description:
          "GST-registered Pan-India Full Truckload (FTL), BharatBenz Closed Container, Flatbed ODC, and Ashok Leyland Heavy Open-Body Road Transport operating from Veerakkalpudur, Mettur Dam, Salem since 2018.",
        telephone: BRAND.phones[0].raw,
        email: BRAND.email,
        taxID: BRAND.gstin,
        foundingDate: String(BRAND.establishedYear),
        founder: {
          "@type": "Person",
          name: BRAND.proprietor,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: `${BRAND.address.line1}, ${BRAND.address.locality}`,
          addressLocality: BRAND.address.city,
          addressRegion: BRAND.address.state,
          postalCode: BRAND.address.pinCode,
          addressCountry: "IN",
        },
        hasMap: BRAND.address.mapsUrl,
        contactPoint: BRAND.phones.map((p) => ({
          "@type": "ContactPoint",
          telephone: p.raw,
          contactType: p.label,
          areaServed: "IN",
          availableLanguage: ["en", "ta"],
        })),
        areaServed: [
          { "@type": "City", name: "Mettur Dam" },
          { "@type": "City", name: "Salem" },
          { "@type": "City", name: "Erode" },
          { "@type": "City", name: "Namakkal" },
          { "@type": "City", name: "Coimbatore" },
          { "@type": "City", name: "Chennai" },
          { "@type": "City", name: "Bengaluru" },
          { "@type": "State", name: "Tamil Nadu" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Full Truckload (FTL) Transport",
          "Closed Container Truck Hire",
          "Heavy Open-Body Lorry Transport",
          "ODC Flatbed Project Cargo",
          "GST & E-Way Bill Compliant Freight",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId(),
        url: `${siteUrl}/`,
        name: BRAND.name,
        inLanguage: "en-IN",
        publisher: {
          "@id": organizationId(),
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalFor(item.path),
    })),
  };
}

export function buildServiceJsonLd(
  services: { name: string; description: string; serviceType: string; path?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": services.map((s) => ({
      "@type": "Service",
      name: s.name,
      serviceType: s.serviceType,
      description: s.description,
      url: canonicalFor(s.path || "/services"),
      provider: {
        "@id": organizationId(),
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(article: {
  slug: string;
  headline: string;
  description: string;
  category: string;
}) {
  const url = canonicalFor(`/knowledge/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    articleSection: article.category,
    inLanguage: "en-IN",
    mainEntityOfPage: url,
    url,
    image: absoluteAssetUrl(DEFAULT_OG_IMAGE),
    author: {
      "@type": "Person",
      name: BRAND.proprietor,
    },
    publisher: {
      "@id": organizationId(),
    },
  };
}
