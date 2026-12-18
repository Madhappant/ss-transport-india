"use client";

import React, { useEffect, useState } from "react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { BrandCrest } from "./BrandCrest";

const PRELOADER_FRAMES = [
  {
    src: "/images/studio/hero-dark-truck.jpg",
    label: "CLOSED CONTAINER",
  },
  {
    src: "/images/studio/fleet-open-lorry.jpg",
    label: "HEAVY OPEN LORRY",
  },
  {
    src: "/images/studio/hero-light-cargo.jpg",
    label: "PALLETIZED FREIGHT",
  },
  {
    src: "/images/studio/fleet-container.jpg",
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
      const seen = window.sessionStorage.getItem("ss_intro_seen");
      if (seen === "1") return;
      window.sessionStorage.setItem("ss_intro_seen", "1");
    } catch {
      return;
    }

    const startTimer = window.setTimeout(() => {
      setVisible(true);
    }, 0);

    const frameTimer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % PRELOADER_FRAMES.length);
    }, 450);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 2100);

    const unmountTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2800);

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
      className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center overflow-hidden"
      style={{
        transform: exiting ? "translateY(-100%)" : "translateY(0%)",
        transition: "transform 0.68s cubic-bezier(0.625, 0.05, 0, 1)",
      }}
    >
      {/* Underlying Brand Emblem Layer */}
      <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none scale-150">
        <BrandCrest darkSurface={false} />
      </div>

      {/* Centered 1:1 Cutout Sequence Frame (mirrors Registix .video-preloader__frame) */}
      <div className="relative z-10 w-[min(86vw,540px)] aspect-square rounded-2xl overflow-hidden bg-[#141414] border border-[#141414]/10 shadow-2xl">
        <Image
          src={activeFrame.src}
          alt={activeFrame.label}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 86vw, 540px"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between">
          <BrandCrest darkSurface />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white px-2.5 py-1 rounded bg-[#E44620]">
            {activeFrame.label}
          </span>
        </div>
      </div>

      {/* Bottom-Right SKIP INTRO Control */}
      <button
        type="button"
        onClick={handleSkip}
        className={`group fixed bottom-7 right-6 sm:bottom-12 sm:right-12 inline-flex items-center gap-4 hover:gap-6 text-[#141414] font-mono-tech text-xs uppercase tracking-[0.16em] opacity-65 hover:opacity-100 transition-[opacity,gap] duration-300 min-h-[44px] px-3 cursor-pointer ${
          exiting ? "opacity-0 pointer-events-none" : ""
        }`}
      >
        <span>SKIP INTRO</span>
        <ChevronRight className="w-4 h-4 text-[#E44620]" aria-hidden="true" />
      </button>
    </div>
  );
}
