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
import { LineReveal, ScrambleText } from "@/components/motion/RegistixMotion";

export function TrustAndMarquee() {
  const marqueeSectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: marqueeSectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-linked opposite horizontal drift matching Registix data-marquee-scroll-speed
  const row1DriftX = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const row2DriftX = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section
      ref={marqueeSectionRef}
      className="py-20 sm:py-28 bg-[#141414] text-white overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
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

        {/* 4 Verified Proof Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {[
            {
              label: "TRANSPORTER RATING",
              icon: <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />,
              main: (
                <>
                  {BRAND.ratingScore}
                  <span className="text-lg font-normal text-[#A19994]"> / 5.0</span>
                </>
              ),
              sub: `${BRAND.ratingLabel} • ${BRAND.ratingCount} VERIFIED RATINGS`,
              subColor: "text-[#16A34A]",
              big: true,
            },
            {
              label: "DELIVERED VOLUME",
              icon: <Award className="w-5 h-5 text-[#E44620]" aria-hidden="true" />,
              main: `${BRAND.completedLoads.toLocaleString("en-IN")}+`,
              sub: "COMPLETED LOADS ON RECORD",
              subColor: "text-[#D4D0CD]",
              big: true,
            },
            {
              label: "TAX COMPLIANCE",
              icon: <ShieldCheck className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />,
              main: (
                <span className="font-mono-tech text-lg sm:text-xl tracking-wide break-all" translate="no">
                  {BRAND.gstin}
                </span>
              ),
              sub: "REGULAR GST • METTUR OFFICE",
              subColor: "text-[#D4D0CD]",
              big: false,
            },
            {
              label: "OPERATOR TRUST",
              icon: <CheckCircle2 className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />,
              main: "Aadhaar Verified",
              sub: `PROP: ${BRAND.proprietor} • EST. ${BRAND.establishedYear}`,
              subColor: "text-[#D4D0CD]",
              big: false,
            },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.625, 0.05, 0, 1] }}
              className="bg-[#1C1C1C] border border-white/10 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#E44620]/60 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs text-[#A19994] uppercase tracking-wider">
                  {card.label}
                </span>
                {card.icon}
              </div>
              <div>
                <div
                  className={`font-display font-bold text-white tabular-nums ${
                    card.big ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"
                  }`}
                >
                  {card.main}
                </div>
                <p className={`font-mono-tech text-xs uppercase tracking-wider mt-2 ${card.subColor}`}>
                  {card.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Registix Dual-Track Counter-Tilted Marquee (-3deg Light & +2deg Dark) */}
      <div className="relative py-8 space-y-4 marquee-wrapper">
        {/* Top Light Track (-3deg tilt) */}
        <div className="bg-[#F5F5F5] py-3.5 -rotate-2 sm:-rotate-3 scale-[1.04] border-y border-[#141414]/15 overflow-hidden">
          <motion.div style={prefersReduced ? undefined : { x: row1DriftX }}>
            <div className="animate-marquee-left gap-4">
              {[...INDUSTRIES_MARQUEE_ROW_1, ...INDUSTRIES_MARQUEE_ROW_1].map((item, idx) => (
                <span
                  key={`r1-${idx}`}
                  className="bevel-badge shrink-0 bg-white border border-[#141414]/15 px-5 py-2 font-mono-tech text-xs tracking-[0.14em] text-[#141414] uppercase"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E44620]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Dark Track (+2deg tilt) */}
        <div className="bg-[#000000] py-3.5 rotate-1 sm:rotate-2 scale-[1.04] border-y border-white/10 overflow-hidden">
          <motion.div style={prefersReduced ? undefined : { x: row2DriftX }}>
            <div className="animate-marquee-right gap-4">
              {[...INDUSTRIES_MARQUEE_ROW_2, ...INDUSTRIES_MARQUEE_ROW_2].map((item, idx) => (
                <span
                  key={`r2-${idx}`}
                  className="bevel-badge shrink-0 bg-[#141414] border border-[#E44620]/40 px-5 py-2 font-mono-tech text-xs tracking-[0.14em] text-white/75 uppercase"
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
