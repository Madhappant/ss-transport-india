import React from "react";
import { HomeHeroSplit } from "@/components/home/HomeHeroSplit";
import { ProcessShowcase } from "@/components/home/ProcessShowcase";
import { TrustAndMarquee } from "@/components/home/TrustAndMarquee";
import { CategoryExplorer } from "@/components/ui/CategoryExplorer";
import { CorridorDeckSection } from "@/components/home/CorridorDeckSection";
import { ClosingCtaBanner } from "@/components/ui/ClosingCtaBanner";
import {
  LineReveal,
  RedWipeWordCycle,
  ScrambleText,
} from "@/components/motion/RegistixMotion";

export default function HomePage() {
  return (
    <>
      {/* Band 1: 50/50 Split Hero with Flex Hover, X-Ray Spotlight & Pill Fill */}
      <HomeHeroSplit />

      {/* Band 2: Editorial Mission Statement with Masked Line Reveal & Red Wipe Words */}
      <section className="py-20 sm:py-28 bg-white border-t border-[#141414]/10">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#665F5B] mb-5">
            <ScrambleText
              text="S.S TRANSPORT • SALEM & METTUR TO ALL OVER INDIA"
              indicator
            />
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-semibold text-[#141414] leading-[1.12]">
            <LineReveal>We partner with Indian manufacturers</LineReveal>
            <LineReveal delay={0.08}>
              to take control of{" "}
              <RedWipeWordCycle
                words={[
                  "Pan-India road freight",
                  "container dispatch",
                  "verified FTL capacity",
                ]}
              />
            </LineReveal>
            <LineReveal delay={0.16}>
              and turn every dispatch into reliable delivery.
            </LineReveal>
          </h2>
        </div>
      </section>

      {/* Band 3: Pinned Scroll-Scrubbed 01 / 02 / 03 Showcase */}
      <ProcessShowcase />

      {/* Band 4: Verified Rating & Load Proof + Scroll-Reactive Tilted Marquee */}
      <TrustAndMarquee />

      {/* Band 5: Interactive 8-Category Fleet & Cargo Explorer */}
      <CategoryExplorer />

      {/* Band 6: Corridor Ticker & Interactive Draggable Stacked Fleet Deck */}
      <CorridorDeckSection />

      {/* Band 7: Closing Dark Highway CTA Banner */}
      <ClosingCtaBanner />
    </>
  );
}
