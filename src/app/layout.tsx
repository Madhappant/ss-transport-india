import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/ui/SiteChrome";
import { BRAND } from "@/data/brand";
import { absoluteAssetUrl, DEFAULT_OG_IMAGE, getSiteUrl } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0E0E10",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${getSiteUrl()}/`),
  title: {
    default: "S S Transport | All-India FTL & Container Fleet — Salem",
    template: "%s | S S Transport",
  },
  description:
    "Direct GST-registered Pan-India FTL, BharatBenz closed container & Ashok Leyland heavy lorry transport from Mettur Dam, Salem since 2018. Call +91 90873 34116.",
  robots: {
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
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    title: "S S Transport | All-India FTL & Container Fleet — Salem",
    description:
      "Direct GST-registered Pan-India FTL, BharatBenz closed container & Ashok Leyland heavy lorry transport from Mettur Dam, Salem since 2018.",
    url: `${getSiteUrl()}/`,
    images: [
      {
        url: absoluteAssetUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: "S S Transport BharatBenz closed container and flatbed fleet operating across India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "S S Transport | All-India FTL & Container Fleet — Salem",
    description:
      "GST-registered Pan-India FTL, closed container & heavy lorry transport from Mettur Dam, Salem since 2018.",
    images: [absoluteAssetUrl(DEFAULT_OG_IMAGE)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
