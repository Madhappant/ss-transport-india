"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Minus } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { CORE_CATEGORIES } from "@/data/fleet-and-services";
import { BevelBadge } from "./BevelBadge";
import { NeswButton } from "./NeswButton";
import { LineReveal, ScrambleText } from "@/components/motion/RegistixMotion";

interface CategoryExplorerProps {
  heading?: string;
  subheading?: string;
}

export function CategoryExplorer({
  heading = "Core Fleet & Cargo Categories",
  subheading = "Select a transport category to inspect chassis specifications, load applications, and instant booking options.",
}: CategoryExplorerProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const active = CORE_CATEGORIES[selectedIdx];

  const handlePrev = () => {
    setSelectedIdx((prev) => (prev === 0 ? CORE_CATEGORIES.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setSelectedIdx((prev) => (prev + 1) % CORE_CATEGORIES.length);
  };

  return (
    <section className="py-20 sm:py-28 bg-dot-matrix-light border-y border-[#0E0E10]/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <BevelBadge variant="outline-light" className="mb-4">
              <ScrambleText text="CORE CATEGORIES WE MOVE" indicator />
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#0E0E10] max-w-2xl">
              <LineReveal>{heading}</LineReveal>
            </h2>
          </div>
          <p className="text-[#4D4744] max-w-md text-sm sm:text-base">{subheading}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Accordion Selector */}
          <div
            className="lg:col-span-5 flex flex-col divide-y divide-[#0E0E10]/12 border border-[#0E0E10]/12 bg-white rounded-lg overflow-hidden shadow-xs"
            role="tablist"
            aria-label="Fleet and cargo categories"
          >
            {CORE_CATEGORIES.map((cat, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <div
                  key={cat.id}
                  className={`transition-colors ${
                    isActive ? "bg-[#0E0E10] text-white" : "bg-white text-[#0E0E10]"
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer min-h-[56px] ${
                      isActive ? "" : "hover:bg-[#0E0E10]/5"
                    }`}
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono-tech text-xs ${
                          isActive ? "text-[#F2541B]" : "text-[#5C5551]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display font-medium text-base sm:text-lg">
                        {cat.title}
                      </span>
                    </span>
                    <span
                      className={`w-6 h-6 rounded-[3px] flex items-center justify-center shrink-0 ${
                        isActive ? "bg-[#F2541B] text-white" : "text-[#5C5551]"
                      }`}
                      aria-hidden="true"
                    >
                      {isActive ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isActive ? "grid-rows-[1fr] opacity-100 pb-4 px-5" : "grid-rows-[0fr] opacity-0 px-5"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs sm:text-sm text-[#C9C4C0] leading-relaxed pl-7">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Framed Stage with 4 Signal-Orange Corners & Pre-Mounted Eager Image Stack */}
          <div className="lg:col-span-7 relative bg-[#0E0E10] text-white rounded-xl border border-[#0E0E10]/25 shadow-2xl p-2 sm:p-3">
            <span className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-[#F2541B] z-20" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#F2541B] z-20" aria-hidden="true" />
            <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-[#F2541B] z-20" aria-hidden="true" />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#F2541B] z-20" aria-hidden="true" />

            <div className="relative aspect-[16/10] w-full bg-[#0A0A0C] rounded-lg overflow-hidden">
              {CORE_CATEGORIES.map((cat, idx) => {
                const isActive = idx === selectedIdx;
                return (
                  <div
                    key={cat.id}
                    aria-hidden={!isActive}
                    className="absolute inset-0 will-change-[opacity,transform]"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: prefersReduced
                        ? "none"
                        : isActive
                          ? "translateY(0%) translateZ(0)"
                          : "translateY(10%) translateZ(0)",
                      transition: prefersReduced
                        ? "none"
                        : "opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                  >
                    <Image
                      src={cat.image}
                      alt={cat.imageAlt}
                      fill
                      loading="eager"
                      decoding="async"
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                  </div>
                );
              })}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-transparent to-black/30 pointer-events-none z-10" />

              <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-20">
                <BevelBadge variant="accent">
                  <ScrambleText text={active.eyebrow} triggerKey={active.id} speedMs={20} />
                </BevelBadge>
                <span className="font-mono-tech text-xs bg-black/75 backdrop-blur-md text-white px-3 py-1.5 rounded border border-white/15">
                  {active.specs}
                </span>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-2 z-20">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous category vehicle"
                  className="w-10 h-10 rounded bg-black/75 hover:bg-[#F2541B] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next category vehicle"
                  className="w-10 h-10 rounded bg-black/75 hover:bg-[#F2541B] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-4">
                {active.title}
              </h3>

              <div className="mb-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#A59D97] mb-3">
                  TYPICAL CARGO &amp; APPLICATIONS
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.subTags.map((tag) => (
                    <span
                      key={tag}
                      className="pill-fill bevel-badge bg-white/8 border border-white/15 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                <div className="font-mono-tech text-xs text-[#A59D97]">
                  DISPATCH ORIGIN:{" "}
                  <span className="text-white">METTUR / SALEM &rarr; ALL INDIA</span>
                </div>
                <NeswButton
                  href={`/contact?type=${active.queryType}`}
                  variant="accent"
                >
                  Request This Vehicle
                </NeswButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
