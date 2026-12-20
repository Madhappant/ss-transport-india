"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { LineReveal, ScrambleText } from "@/components/motion/RegistixMotion";

const LOAD_ANGLES = [
  {
    id: "flatbed-side",
    label: "Full Flatbed Rig",
    code: "ANGLE 01",
    caption:
      "Actual BharatBenz multi-axle flatbed prime mover (TN 93 K 0011) hauling heavy industrial steel pressure vessel & rectangular duct fabrication.",
    image: "/images/loads/load1-flatbed-side.jpg",
    alt: "S S Transport BharatBenz flatbed trailer carrying steel pressure vessel and industrial duct",
  },
  {
    id: "vessel-front",
    label: "Vessel Securing",
    code: "ANGLE 02",
    caption:
      "Dual flanged cylindrical pressure vessel and structural hopper lashed with heavy-duty orange and amber ratchet straps for long-haul safety.",
    image: "/images/loads/load1-vessel-front.jpg",
    alt: "Close-up of industrial steel pressure vessel strapped securely onto flatbed trailer",
  },
  {
    id: "vessel-rear",
    label: "Rear Clearance",
    code: "ANGLE 03",
    caption:
      "Rear inspection view confirming balanced deck loading, steel mounting clearance, and secure anchor tension prior to highway dispatch.",
    image: "/images/loads/load1-vessel-rear.jpg",
    alt: "Rear view of heavy steel vessel secured on S S Transport flatbed deck",
  },
];

export function LoadSpotlightSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const current = LOAD_ANGLES[activeIdx];

  return (
    <section className="py-20 sm:py-28 bg-[#0E0E10] text-white border-y border-white/10 studio-grain overflow-hidden">
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <BevelBadge variant="accent">
              <ScrambleText text="PROVEN PROJECT CARGO • REAL LOAD" indicator />
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08] max-w-3xl">
              <LineReveal>Heavy ODC &amp; industrial vessels moved safely.</LineReveal>
            </h2>
          </div>

          <p className="text-[#C9C4C0] max-w-md text-sm sm:text-base leading-relaxed">
            Real dispatch evidence from our BharatBenz flatbed rig (
            <span className="font-mono-tech text-[#F5B727]" translate="no">
              TN 93 K 0011
            </span>
            )—engineered for plant equipment, steel fabrications, and oversized factory cargo.
          </p>
        </div>

        {/* Interactive Angle Tabs with layoutId Sliding Highlight */}
        <div
          className="flex flex-wrap gap-2 mb-6"
          role="tablist"
          aria-label="Heavy load inspection angles"
        >
          {LOAD_ANGLES.map((angle, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={angle.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`relative px-5 py-2.5 min-h-[44px] rounded-full font-mono-tech text-xs uppercase tracking-wider cursor-pointer transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#A59D97] hover:text-white border border-white/12"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="load-angle-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F2541B] to-[#8C2E20]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  {angle.code} &bull; {angle.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Pre-Mounted Eager Real Photo Stack (All 3 Angles Loaded Upfront!) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-white/15 bg-[#0A0A0C] aspect-[16/9]">
            {LOAD_ANGLES.map((angle, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={angle.id}
                  aria-hidden={!isActive}
                  className="absolute inset-0 will-change-[opacity,transform]"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: prefersReduced
                      ? "none"
                      : isActive
                        ? "scale(1) translateZ(0)"
                        : "scale(1.035) translateZ(0)",
                    transition: prefersReduced
                      ? "none"
                      : "opacity 0.38s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <Image
                    src={angle.image}
                    alt={angle.alt}
                    fill
                    loading="eager"
                    decoding="sync"
                    priority={idx === 0}
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
              );
            })}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25 pointer-events-none z-10" />
            <div className="absolute top-4 left-4 z-20">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-black/75 backdrop-blur-md border border-[#F5B727]/40 font-mono-tech text-[11px] text-[#F5B727]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                VERIFIED CLIENT DISPATCH
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 z-20">
              <p className="text-sm sm:text-base text-white/95 max-w-2xl leading-relaxed">
                {current.caption}
              </p>
            </div>
          </div>

          {/* Right Technical Load Specs Card */}
          <div className="lg:col-span-4 bg-[#17171A] border border-white/12 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#F5B727]">
                  EXECUTION SUMMARY
                </p>
                <h3 className="font-display text-2xl font-semibold text-white mt-1">
                  Industrial ODC Flatbed Movement
                </h3>
              </div>

              <ul className="space-y-3 text-sm text-[#D4D0CD]">
                {[
                  "Multi-axle BharatBenz flatbed prime mover (TN 93 K 0011)",
                  "Flanged cylindrical steel pressure vessel & duct fabrication",
                  "Heavy-duty orange & yellow ratchet belt lashing",
                  "Direct factory-to-site transport without re-handling",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#F2541B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/10">
              <NeswButton href="/contact?type=open_lorry" variant="accent" className="w-full">
                Book Heavy / ODC Load
              </NeswButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
