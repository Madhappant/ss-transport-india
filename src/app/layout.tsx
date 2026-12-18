import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/ui/SiteChrome";
import { BRAND } from "@/data/brand";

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

export const metadata: Metadata = {
  title: {
    default: "S S Transport | All-India FTL & Closed Container Transport — Mettur Dam, Salem",
    template: "%s | S S Transport",
  },
  description:
    "S S Transport (Prop: Satheesh Kumar A) — GST-registered (33FMQPS2722N1ZE) & Aadhaar-verified Pan-India Full Truckload, Closed Container (BharatBenz), and Heavy Open-Body Lorry (Ashok Leyland) transport operating from Veerakkalpudur, Mettur Dam, Salem since 2018. 1,072+ loads completed.",
  keywords: [
    "S S Transport",
    "Mettur Dam transport",
    "Salem lorry service",
    "All India container transport",
    "Veerakkalpudur goods transport",
    "Full truckload Tamil Nadu",
    "BharatBenz container hire Salem",
    "Ashok Leyland lorry booking Mettur",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND.name,
    description:
      "Pan-India Full Truckload, Closed Container, and Heavy Open-Body Road Transport from Mettur Dam, Salem, Tamil Nadu.",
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
      streetAddress: "3/3/26, Ramesh Metal Main Road, Bhavani Road, Veerakkalpudur",
      addressLocality: "Mettur Dam",
      addressRegion: "Tamil Nadu",
      postalCode: "636404",
      addressCountry: "IN",
    },
    areaServed: "IN",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(BRAND.ratingScore),
      ratingCount: String(BRAND.ratingCount),
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#141414" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
