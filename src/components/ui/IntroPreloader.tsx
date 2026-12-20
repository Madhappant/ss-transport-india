"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { BrandCrest } from "./BrandCrest";

const PRELOADER_FRAMES = [
  {
    src: "/images/studio/ss-hero-master-dark.jpg",
    label: "CLOSED CONTAINER",
  },
  {
    src: "/images/studio/ss-flatbed-odc-studio.jpg",
    label: "FLATBED ODC RIG",
  },
  {
    src: "/images/studio/ss-container-side-studio.jpg",
    label: "SS TRANSPORT FLEET",
  },
  {
    src: "/images/studio/ss-highway-corridor.jpg",
    label: "ALL OVER INDIA",
  },
];

export function IntroPreloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      const seen = window.sessionStorage.getItem("ss_intro_v2_seen");
      if (seen === "1") return;
      window.sessionStorage.setItem("ss_intro_v2_seen", "1");
    } catch {
      return;
    }

    const startTimer = window.setTimeout(() => setVisible(true), 0);
    const frameTimer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % PRELOADER_FRAMES.length);
    }, 420);
    const exitTimer = window.setTimeout(() => setExiting(true), 2200);
    const unmountTimer = window.setTimeout(() => setVisible(false), 2900);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(frameTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => setVisible(false), 620);
  };

  if (!visible) return null;

  const activeFrame = PRELOADER_FRAMES[frameIdx];

  return (
    <div
      role="dialog"
      aria-label="S S Transport intro sequence"
      className="fixed inset-0 z-[9999] bg-[#070709] text-white flex flex-col items-center justify-center overflow-hidden px-5"
      style={{
        transform: exiting ? "translateY(-100%)" : "translateY(0%)",
        transition: "transform 0.7s cubic-bezier(0.625, 0.05, 0, 1)",
      }}
    >
      {/* Subtle Ambient Gold-Orange Glow */}
      <div
        aria-hidden="true"
        className="absolute w-[520px] h-[520px] rounded-full bg-[#F2541B]/12 blur-[120px] pointer-events-none"
      />

      {/* Centered Logo with Light-Sweep Shimmer + Fleet Preview */}
      <div className="relative z-10 flex flex-col items-center gap-7 w-full max-w-[540px]">
        <div className="relative overflow-hidden px-4 py-2">
          <BrandCrest size="lg" darkSurface />
          <span
            aria-hidden="true"
            className="logo-shimmer-bar absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#F5B727]/40 to-transparent pointer-events-none"
          />
        </div>

        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#111113] border border-white/15 shadow-2xl">
          {PRELOADER_FRAMES.map((frame, idx) => (
            <Image
              key={frame.src}
              src={frame.src}
              alt={frame.label}
              fill
              loading="eager"
              decoding="sync"
              priority
              className="object-cover transition-opacity duration-200"
              style={{ opacity: idx === frameIdx ? 1 : 0 }}
              sizes="(max-width: 768px) 90vw, 540px"
            />
          ))}
          <div className="relative z-10 h-full w-full flex items-end p-4 bg-gradient-to-t from-black/90 via-black/30 to-transparent">
            <div className="w-full flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F5B727]">
                METTUR DAM • SALEM
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white px-2.5 py-1 rounded bg-[#F2541B]">
                {activeFrame.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Right SKIP INTRO Control */}
      <button
        type="button"
        onClick={handleSkip}
        className={`group fixed bottom-7 right-6 sm:bottom-12 sm:right-12 inline-flex items-center gap-4 hover:gap-6 text-white font-mono-tech text-xs uppercase tracking-[0.16em] opacity-70 hover:opacity-100 transition-[opacity,gap] duration-300 min-h-[44px] px-3 cursor-pointer ${
          exiting ? "opacity-0 pointer-events-none" : ""
        }`}
      >
        <span>SKIP INTRO</span>
        <ChevronRight className="w-4 h-4 text-[#F5B727]" aria-hidden="true" />
      </button>
    </div>
  );
}
