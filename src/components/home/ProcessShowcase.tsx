"use client";

import React, { useEffect, useRef, useState } from "react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Plus, Minus, ShieldCheck } from "lucide-react";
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

  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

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
    <section className="bg-[#F5F5F5] border-t border-[#141414]/10">
      {/* Tall Desktop Scroll-Scrubbed Track; Normal Flow on Mobile */}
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
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#141414] leading-[1.08]">
                  <LineReveal>
                    We take control of your cargo from factory gate to verified Proof of Delivery.
                  </LineReveal>
                </h2>
              </div>

              {/* Registix-style Step Indicator & Vertical Scrub Progress Bar */}
              <div className="hidden lg:flex items-center gap-4 bg-white border border-[#141414]/12 px-5 py-3.5 rounded-xl shrink-0">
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
                            isActive ? "opacity-100 text-[#E44620]" : "opacity-45 text-[#141414]"
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className="h-[2px] w-6 bg-[#141414] origin-left transition-transform duration-300"
                          style={{
                            transform: isActive ? "scaleX(1)" : "scaleX(0)",
                          }}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
                <div className="w-[3px] h-14 bg-[#141414]/15 rounded-full overflow-hidden relative">
                  <motion.div
                    className="w-full h-full bg-[#E44620] origin-top"
                    style={prefersReduced ? { scaleY: 1 } : { scaleY: progressScaleY }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Animated Media Card */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden bg-[#141414] text-white border border-[#141414] shadow-2xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={prefersReduced ? false : { opacity: 0.25, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0.25 }}
                        transition={{ duration: 0.35, ease: [0.625, 0.05, 0, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={current.image}
                          alt={current.imageAlt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      </motion.div>
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/15 to-black/35" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
                      <span className="font-mono-tech text-xs px-3 py-1 rounded bg-[#E44620] text-white font-semibold">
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

                  <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#141414]">
                    <div className="flex items-center gap-3">
                      <ShieldCheck
                        className="w-5 h-5 text-[#16A34A] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono-tech text-xs sm:text-sm text-white">
                        {current.metric}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A19994]">
                      S S TRANSPORT VERIFIED
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Interactive 01 / 02 / 03 Accordion Steps */}
              <div className="lg:col-span-6 divide-y divide-[#141414]/15 border-y border-[#141414]/15 bg-white/60 rounded-xl px-5 sm:px-7">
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
                              isOpen ? "text-[#E44620]" : "text-[#665F5B]"
                            }`}
                          >
                            {step.number}
                          </span>
                          <div>
                            <h3
                              className={`font-display text-xl sm:text-2xl font-semibold transition-colors ${
                                isOpen
                                  ? "text-[#141414]"
                                  : "text-[#141414]/70 group-hover:text-[#141414]"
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
                              ? "bg-[#E44620] text-white"
                              : "bg-[#141414]/8 text-[#141414] group-hover:bg-[#141414]/15"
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
