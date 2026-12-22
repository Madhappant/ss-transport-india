"use client";

import React, { useState } from "react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import {
  DottedSpotlightGrid,
  LineReveal,
  ScrambleText,
} from "@/components/motion/RegistixMotion";

const FLEET_DECK_CARDS = [
  {
    id: "hero-real-bharatbenz",
    label: "OFFICIAL BHARATBENZ UNIT",
    badge: "VERIFIED FLEET • CLOSED CONTAINER",
    title: "BharatBenz Closed Container",
    caption:
      "Signature white cab & oxide-red container with white bands operating Pan-India corridors from Mettur Dam.",
    image: "/images/fleet/hero-real-bharatbenz.webp",
    alt: "Official S S Transport white cab and oxide-red BharatBenz container truck",
  },
  {
    id: "load1-flatbed-real",
    label: "FLATBED ODC • TN 93 K 0011",
    badge: "REAL PROJECT LOAD",
    title: "Heavy Pressure Vessel Flatbed",
    caption:
      "Actual BharatBenz multi-axle flatbed rig hauling industrial steel pressure vessel & hopper duct.",
    image: "/images/loads/load1-flatbed-side.webp",
    alt: "S S Transport BharatBenz flatbed trailer carrying heavy steel pressure vessel",
  },
  {
    id: "master-studio-container",
    label: "SS TRANSPORT CONTAINER",
    badge: "WEATHERPROOF • 20FT / 32FT",
    title: "Oxide-Red Steel Container",
    caption:
      "Tamper-evident rear lockable steel enclosures suited for FMCG, appliances, and palletized loads.",
    image: "/images/studio/ss-container-side-studio.webp",
    alt: "SS Transport BharatBenz oxide-red container truck studio profile",
  },
  {
    id: "studio-flatbed-odc",
    label: "HEAVY INDUSTRIAL DECK",
    badge: "CRANE & RATCHET LASHED",
    title: "Multi-Axle Flatbed Trailer",
    caption:
      "Engineered for boiler tanks, reactors, steel coils, and oversized machinery across India.",
    image: "/images/studio/ss-flatbed-odc-studio.webp",
    alt: "SS Transport BharatBenz flatbed trailer studio render with pressure vessel",
  },
  {
    id: "highway-corridor",
    label: "PAN-INDIA EXPRESS CORRIDORS",
    badge: "ALL OVER INDIA NETWORK",
    title: "Direct Highway Dispatch",
    caption:
      "Point-to-point FTL routing connecting Tamil Nadu factories to Chennai, Bengaluru, Mumbai, Pune, and Delhi NCR.",
    image: "/images/studio/ss-highway-corridor.webp",
    alt: "SS Transport container truck moving along expressway corridor at dusk",
  },
];

const CORRIDOR_TICKER = [
  "METTUR DAM → CHENNAI",
  "SALEM → BENGALURU",
  "SALEM → MUMBAI / JNPT",
  "METTUR → HYDERABAD",
  "TAMIL NADU → PUNE",
  "SALEM → AHMEDABAD",
  "METTUR → DELHI NCR",
  "SALEM → KOLKATA",
];

function getCircularOffset(index: number, active: number, length: number): number {
  let diff = index - active;
  const half = Math.floor(length / 2);
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

export function CorridorDeckSection() {
  const [cardIndex, setCardIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const current = FLEET_DECK_CARDS[cardIndex];
  const total = FLEET_DECK_CARDS.length;

  const handlePrev = () => {
    setCardIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };
  const handleNext = () => {
    setCardIndex((prev) => (prev + 1) % total);
  };

  return (
    <DottedSpotlightGrid className="py-20 sm:py-28">
      {/* Horizontal Corridor Marquee */}
      <div className="mb-16 marquee-wrapper border-y border-[#141414]/15 bg-white/85 backdrop-blur-sm py-3.5">
        <div className="overflow-hidden">
          <div className="animate-marquee-left gap-6 items-center">
            {[...CORRIDOR_TICKER, ...CORRIDOR_TICKER].map((lane, i) => (
              <span
                key={`lane-${i}`}
                className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#141414] flex items-center gap-6 shrink-0"
              >
                <span>{lane}</span>
                <span className="w-2 h-2 bg-[#E44620] rotate-45 inline-block" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Narrative */}
        <div className="lg:col-span-5 space-y-6">
          <BevelBadge variant="accent">
            <ScrambleText text="ACTUAL FLEET ON THE ROAD" indicator />
          </BevelBadge>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#141414] leading-[1.08]">
            <LineReveal>Real trucks. Real accountability across India.</LineReveal>
          </h2>
          <p className="text-[#4D4744] text-base leading-relaxed">
            Drag, swipe, or cycle through our operating fleet—including our BharatBenz
            container carrier and Ashok Leyland heavy cargo unit stationed at our Mettur
            Dam / Salem hub.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <NeswButton href="/corridors" variant="dark" size="lg">
              Explore Corridors
            </NeswButton>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous fleet card"
                className="w-11 h-11 rounded-md border border-[#141414]/20 bg-white hover:border-[#E44620] flex items-center justify-center text-[#141414] cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next fleet card"
                className="w-11 h-11 rounded-md border border-[#141414]/20 bg-white hover:border-[#E44620] flex items-center justify-center text-[#141414] cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="font-mono-tech text-xs text-[#665F5B] ml-2 tabular-nums">
                0{cardIndex + 1} / 0{total}
              </span>
            </div>
          </div>
        </div>

        {/* Right Interactive Draggable 5-Card Horizontal Fan Stack (Zero Z-Rotation, matching Registix!) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div
            className="relative w-full h-[380px] sm:h-[430px] flex items-center justify-center select-none overflow-hidden"
            aria-roledescription="carousel"
            aria-label="Interactive fleet photo stack"
          >
            {FLEET_DECK_CARDS.map((card, idx) => {
              const offset = getCircularOffset(idx, cardIndex, total);
              const absOffset = Math.abs(offset);
              const isFront = offset === 0;

              // Exact Registix horizontal fan transforms: 0% scale(1), ±24% scale(0.9), ±42% scale(0.8)
              const xOffsetPct =
                offset === 0 ? 0 : offset > 0 ? (absOffset === 1 ? 24 : 42) : absOffset === 1 ? -24 : -42;
              const scale = offset === 0 ? 1 : absOffset === 1 ? 0.9 : 0.8;
              const zIndex = offset === 0 ? 5 : absOffset === 1 ? 4 : 3;

              return (
                <motion.div
                  key={card.id}
                  style={{ zIndex }}
                  initial={false}
                  animate={{
                    x: `${xOffsetPct}%`,
                    scale,
                    opacity: absOffset <= 2 ? 1 : 0,
                  }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.48, ease: [0.625, 0.05, 0, 1] }
                  }
                  drag={isFront && !prefersReduced ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -55) handleNext();
                    else if (info.offset.x > 55) handlePrev();
                  }}
                  onClick={() => {
                    if (!isFront) setCardIndex(idx);
                  }}
                  className={`absolute w-[270px] sm:w-[330px] h-[340px] sm:h-[395px] rounded-2xl overflow-hidden bg-[#141414] border shadow-2xl ${
                    isFront
                      ? "border-[#E44620]/70 cursor-grab active:cursor-grabbing"
                      : "border-white/15 cursor-pointer brightness-90"
                  }`}
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    loading="eager"
                    decoding="sync"
                    draggable={false}
                    className="object-cover pointer-events-none"
                    sizes="340px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/20 pointer-events-none" />
                  <div className="absolute top-3.5 left-3.5 right-3.5 pointer-events-none">
                    <BevelBadge variant={isFront ? "accent" : "dark"}>
                      {card.badge}
                    </BevelBadge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      {card.title}
                    </h3>
                    {isFront && (
                      <p className="text-xs text-[#D4D0CD] mt-1 line-clamp-2">
                        {card.caption}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Active Card Bottom Indicator Label (mirrors Registix ■ CAROLINA PANTHERS) */}
          <div className="mt-4 flex items-center justify-between w-full max-w-[340px] px-2">
            <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.14em] text-[#141414]">
              <ScrambleText
                text={current.label}
                indicator
                triggerKey={current.id}
                speedMs={24}
              />
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#E44620] hover:text-[#141414] transition-colors cursor-pointer py-1"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    </DottedSpotlightGrid>
  );
}
