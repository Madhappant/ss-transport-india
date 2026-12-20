"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Plus, Minus, ShieldCheck } from "lucide-react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { HOME_PROCESS_STEPS } from "@/data/fleet-and-services";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { LineReveal, ScrambleText } from "@/components/motion/RegistixMotion";

export function ProcessShowcase() {
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const lastScrollIdxRef = useRef(0);
  const prefersReduced = useReducedMotion();
  const [manualIdx, setManualIdx] = useState<number | null>(null);
  const [scrollStepIdx, setScrollStepIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageContainerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const progressScaleY = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    return scrollYProgress.on("change", (val) => {
      const nextStep = val < 0.34 ? 0 : val < 0.68 ? 1 : 2;
      if (nextStep !== lastScrollIdxRef.current) {
        lastScrollIdxRef.current = nextStep;
        setScrollStepIdx(nextStep);
        setManualIdx(null);
      }
    });
  }, [scrollYProgress]);

  const activeIdx = manualIdx ?? scrollStepIdx;
  const current = HOME_PROCESS_STEPS[activeIdx];

  return (
    <section className="bg-[#F6F6F4] border-t border-[#0E0E10]/10">
      <div
        ref={stageContainerRef}
        className="lg:min-h-[210vh] relative py-16 sm:py-24 lg:py-0"
      >
        <div className="lg:sticky lg:top-[84px] lg:min-h-[calc(100vh-84px)] flex items-center">
          <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-4 lg:py-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-3xl">
                <BevelBadge variant="accent" className="mb-3">
                  <ScrambleText text="HOW IT WORKS" indicator />
                </BevelBadge>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#0E0E10] leading-[1.08]">
                  <LineReveal>
                    We take control of your cargo from factory gate to verified Proof of Delivery.
                  </LineReveal>
                </h2>
              </div>

              <div className="hidden lg:flex items-center gap-4 bg-white border border-[#0E0E10]/12 px-5 py-3.5 rounded-xl shrink-0">
                <div className="flex flex-col gap-1.5">
                  {HOME_PROCESS_STEPS.map((step, i) => {
                    const isActive = i === activeIdx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setManualIdx(i)}
                        className="flex items-center gap-2.5 text-left cursor-pointer"
                      >
                        <span
                          className={`font-mono-tech text-xs font-semibold transition-opacity duration-300 ${
                            isActive ? "opacity-100 text-[#F2541B]" : "opacity-45 text-[#0E0E10]"
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className="h-[2px] w-6 bg-[#0E0E10] origin-left transition-transform duration-300"
                          style={{
                            transform: isActive ? "scaleX(1)" : "scaleX(0)",
                          }}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
                <div className="w-[3px] h-14 bg-[#0E0E10]/15 rounded-full overflow-hidden relative">
                  <motion.div
                    className="w-full h-full bg-gradient-to-b from-[#F5B727] to-[#F2541B] origin-top"
                    style={prefersReduced ? { scaleY: 1 } : { scaleY: progressScaleY }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Pre-Mounted Eager Image Stack (Zero Unmount / Zero Load Flicker) */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden bg-[#0E0E10] text-white border border-[#0E0E10] shadow-2xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E10]">
                    {HOME_PROCESS_STEPS.map((step, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <div
                          key={step.id}
                          aria-hidden={!isActive}
                          className="absolute inset-0 will-change-[opacity,transform]"
                          style={{
                            opacity: isActive ? 1 : 0,
                            transform: prefersReduced
                              ? "none"
                              : isActive
                                ? "scale(1) translateZ(0)"
                                : "scale(1.04) translateZ(0)",
                            transition: prefersReduced
                              ? "none"
                              : "opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                            pointerEvents: isActive ? "auto" : "none",
                          }}
                        >
                          <Image
                            src={step.image}
                            alt={step.imageAlt}
                            fill
                            loading="eager"
                            decoding="sync"
                            priority={idx === 0}
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                        </div>
                      );
                    })}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/15 to-black/35 pointer-events-none z-10" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 z-20">
                      <span className="font-mono-tech text-xs px-3 py-1 rounded bg-[#F2541B] text-white font-semibold">
                        STEP {current.number} / 03
                      </span>
                      <BevelBadge variant="dark">
                        <ScrambleText
                          text={current.shortTag}
                          triggerKey={current.id}
                          speedMs={24}
                        />
                      </BevelBadge>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0E0E10]">
                    <div className="flex items-center gap-3">
                      <ShieldCheck
                        className="w-5 h-5 text-[#16A34A] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono-tech text-xs sm:text-sm text-white">
                        {current.metric}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A59D97]">
                      S S TRANSPORT VERIFIED
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Interactive 01 / 02 / 03 Accordion Steps */}
              <div className="lg:col-span-6 divide-y divide-[#0E0E10]/15 border-y border-[#0E0E10]/15 bg-white/80 rounded-xl px-5 sm:px-7 shadow-xs">
                {HOME_PROCESS_STEPS.map((step, idx) => {
                  const isOpen = activeIdx === idx;
                  return (
                    <div key={step.id} className="py-1.5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setManualIdx(idx)}
                        className="w-full py-5 flex items-start justify-between gap-4 text-left group cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono-tech text-sm font-semibold transition-colors ${
                              isOpen ? "text-[#F2541B]" : "text-[#5C5551]"
                            }`}
                          >
                            {step.number}
                          </span>
                          <div>
                            <h3
                              className={`font-display text-xl sm:text-2xl font-semibold transition-colors ${
                                isOpen
                                  ? "text-[#0E0E10]"
                                  : "text-[#0E0E10]/70 group-hover:text-[#0E0E10]"
                              }`}
                            >
                              {step.title}
                            </h3>
                            <div
                              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                                isOpen
                                  ? "grid-rows-[1fr] opacity-100 mt-3"
                                  : "grid-rows-[0fr] opacity-0"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <p className="text-[#4D4744] text-sm sm:text-base leading-relaxed max-w-xl">
                                  {step.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <span
                          className={`mt-1 w-9 h-9 rounded-[4px] flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-[#F2541B] text-white"
                              : "bg-[#0E0E10]/8 text-[#0E0E10] group-hover:bg-[#0E0E10]/15"
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
