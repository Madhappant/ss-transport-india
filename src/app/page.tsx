import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HomeHeroSplit } from "@/components/home/HomeHeroSplit";
import { ProcessShowcase } from "@/components/home/ProcessShowcase";
import { TrustAndMarquee } from "@/components/home/TrustAndMarquee";
import { LoadSpotlightSection } from "@/components/home/LoadSpotlightSection";
import { PanIndiaRouteMap } from "@/components/home/PanIndiaRouteMap";
import { CategoryExplorer } from "@/components/ui/CategoryExplorer";
import { CorridorDeckSection } from "@/components/home/CorridorDeckSection";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  LineReveal,
  RedWipeWordCycle,
  ScrambleText,
} from "@/components/motion/RegistixMotion";
import { buildMetadata, buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "S S Transport | All-India FTL & Container Fleet — Salem",
  absoluteTitle: true,
  description:
    "Direct GST-registered Pan-India FTL, BharatBenz closed container & Ashok Leyland heavy lorry transport from Mettur Dam, Salem since 2018. Call +91 90873 34116.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />

      {/* Band 1: 50/50 Split Hero — Exact SS TRANSPORT Livery + X-Ray + 3D Parallax */}
      <HomeHeroSplit />

      {/* Band 2: Editorial Mission Statement with Masked Line Reveal & Gold-Orange Wipe */}
      <section className="py-20 sm:py-28 bg-white border-t border-[#0E0E10]/10">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#5C5551] mb-5">
            <ScrambleText
              text="S.S TRANSPORT • SALEM & METTUR TO ALL OVER INDIA"
              indicator
            />
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-semibold text-[#0E0E10] leading-[1.12]">
            <LineReveal>We partner with Indian manufacturers</LineReveal>
            <LineReveal delay={0.08}>
              to take control of{" "}
              <RedWipeWordCycle
                words={[
                  "Pan-India road freight",
                  "container dispatch",
                  "heavy ODC transport",
                ]}
              />
            </LineReveal>
            <LineReveal delay={0.16}>
              and turn every dispatch into reliable delivery.
            </LineReveal>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-[#4D4744] leading-relaxed">
            Operating directly from Veerakkalpudur, Mettur Dam (Salem, Tamil Nadu), S S Transport
            moves{" "}
            <Link href="/services" className="underline underline-offset-4 hover:text-[#E44620]">
              FTL, closed container, and heavy open-body loads
            </Link>{" "}
            across{" "}
            <Link href="/corridors" className="underline underline-offset-4 hover:text-[#E44620]">
              Chennai, Bengaluru, Mumbai, Pune, Gujarat, and Delhi NCR
            </Link>
            —with transparent billing documented in our{" "}
            <Link href="/faq" className="underline underline-offset-4 hover:text-[#E44620]">
              freight FAQs
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Band 3: Pinned Scroll-Scrubbed 01 / 02 / 03 Showcase */}
      <ProcessShowcase />

      {/* Band 4: Spotlight Bento Counters + Counter-Tilted Dual Marquee */}
      <TrustAndMarquee />

      {/* Band 5: Real Heavy ODC / Project Load 3-Angle Inspector */}
      <LoadSpotlightSection />

      {/* Band 6: Interactive 8-Category Fleet & Cargo Explorer */}
      <CategoryExplorer />

      {/* Band 7: Interactive Animated Pan-India Corridor SVG Route Map */}
      <PanIndiaRouteMap />

      {/* Band 8: Corridor Ticker & Draggable 5-Card Real Fleet Deck */}
      <CorridorDeckSection />

      {/* Band 9: Closing Dark Highway CTA Banner */}
      <ClosingCtaBanner />
    </>
  );
}
