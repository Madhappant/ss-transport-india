"use client";

import React, { useRef } from "react";
import { ShieldCheck, Star, Award, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { BRAND } from "@/data/brand";
import {
  INDUSTRIES_MARQUEE_ROW_1,
  INDUSTRIES_MARQUEE_ROW_2,
} from "@/data/fleet-and-services";
import { BevelBadge } from "@/components/ui/BevelBadge";
import {
  AnimatedCounter,
  LineReveal,
  ScrambleText,
  SpotlightBentoCard,
} from "@/components/motion/RegistixMotion";

export function TrustAndMarquee() {
  const marqueeSectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: marqueeSectionRef,
    offset: ["start end", "end start"],
  });

  const row1DriftX = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const row2DriftX = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section
      ref={marqueeSectionRef}
      className="py-20 sm:py-28 bg-[#0E0E10] text-white overflow-hidden studio-grain"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <BevelBadge variant="accent" className="mb-4">
              <ScrambleText text="VERIFIED TRANSPORTER TRACK RECORD" indicator />
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl">
              <LineReveal>Proven reliability across 1,072+ dispatches.</LineReveal>
            </h2>
          </div>
          <p className="text-[#C9C4C0] max-w-md text-sm sm:text-base leading-relaxed">
            Backed by active Regular GST registration, Aadhaar identity verification, and
            independent transporter ratings earned since {BRAND.establishedYear}.
          </p>
        </div>

        {/* 4 Spotlight Bento Proof Cards with Odometer Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <SpotlightBentoCard className="p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#A59D97] uppercase tracking-wider">
                TRANSPORTER RATING
              </span>
              <Star className="w-5 h-5 fill-[#F5B727] text-[#F5B727]" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">
                <AnimatedCounter target={BRAND.ratingScore} decimals={1} />
                <span className="text-lg font-normal text-[#A59D97]"> / 5.0</span>
              </div>
              <p className="font-mono-tech text-xs text-[#16A34A] uppercase tracking-wider mt-2">
                {BRAND.ratingLabel} &bull;{" "}
                <AnimatedCounter target={BRAND.ratingCount} /> RATINGS
              </p>
            </div>
          </SpotlightBentoCard>

          <SpotlightBentoCard className="p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#A59D97] uppercase tracking-wider">
                DELIVERED VOLUME
              </span>
              <Award className="w-5 h-5 text-[#F2541B]" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">
                <AnimatedCounter target={BRAND.completedLoads} suffix="+" />
              </div>
              <p className="font-mono-tech text-xs text-[#D4D0CD] uppercase tracking-wider mt-2">
                COMPLETED LOADS ON RECORD
              </p>
            </div>
          </SpotlightBentoCard>

          <SpotlightBentoCard className="p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#A59D97] uppercase tracking-wider">
                TAX COMPLIANCE
              </span>
              <ShieldCheck className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
            </div>
            <div>
              <div
                className="font-mono-tech text-lg sm:text-xl font-semibold text-[#F5B727] tracking-wide break-all"
                translate="no"
              >
                {BRAND.gstin}
              </div>
              <p className="font-mono-tech text-xs text-[#D4D0CD] uppercase tracking-wider mt-2">
                REGULAR GST &bull; METTUR OFFICE
              </p>
            </div>
          </SpotlightBentoCard>

          <SpotlightBentoCard className="p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#A59D97] uppercase tracking-wider">
                OPERATOR TRUST
              </span>
              <CheckCircle2 className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                Est. <AnimatedCounter target={BRAND.establishedYear} formatIndian={false} />
              </div>
              <p className="font-mono-tech text-xs text-[#D4D0CD] uppercase tracking-wider mt-2">
                AADHAAR VERIFIED &bull; {BRAND.proprietor}
              </p>
            </div>
          </SpotlightBentoCard>
        </div>
      </div>

      {/* Dual-Track Counter-Tilted Marquee (-3deg Light & +2deg Dark) */}
      <div className="relative z-10 py-8 space-y-4 marquee-wrapper">
        <div className="bg-[#F6F6F4] py-3.5 -rotate-2 sm:-rotate-3 scale-[1.04] border-y border-[#0E0E10]/15 overflow-hidden">
          <motion.div style={prefersReduced ? undefined : { x: row1DriftX }}>
            <div className="animate-marquee-left gap-4">
              {[...INDUSTRIES_MARQUEE_ROW_1, ...INDUSTRIES_MARQUEE_ROW_1].map((item, idx) => (
                <span
                  key={`r1-${idx}`}
                  className="bevel-badge shrink-0 bg-white border border-[#0E0E10]/15 px-5 py-2 font-mono-tech text-xs tracking-[0.14em] text-[#0E0E10] uppercase"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="bg-[#050505] py-3.5 rotate-1 sm:rotate-2 scale-[1.04] border-y border-[#8C2E20]/50 overflow-hidden">
          <motion.div style={prefersReduced ? undefined : { x: row2DriftX }}>
            <div className="animate-marquee-right gap-4">
              {[...INDUSTRIES_MARQUEE_ROW_2, ...INDUSTRIES_MARQUEE_ROW_2].map((item, idx) => (
                <span
                  key={`r2-${idx}`}
                  className="bevel-badge shrink-0 bg-[#141417] border border-[#F5B727]/40 px-5 py-2 font-mono-tech text-xs tracking-[0.14em] text-white/85 uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
