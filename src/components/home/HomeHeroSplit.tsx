"use client";

import React, { useRef, useState } from "react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import Link from "next/link";
import { ShieldCheck, Star } from "lucide-react";
import { BRAND } from "@/data/brand";
import { NeswButton } from "@/components/ui/NeswButton";

function XRayTruckBlueprint({ dark }: { dark: boolean }) {
  const strokeColor = dark ? "#E44620" : "#141414";
  const subStroke = dark ? "rgba(255,255,255,0.45)" : "rgba(228,70,32,0.55)";

  return (
    <svg
      viewBox="0 0 600 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-full"
    >
      {/* Engineering Grid Lines */}
      <g stroke={subStroke} strokeWidth="0.6" strokeDasharray="4 4">
        <line x1="40" y1="90" x2="560" y2="90" />
        <line x1="40" y1="320" x2="560" y2="320" />
        <line x1="120" y1="40" x2="120" y2="380" />
        <line x1="480" y1="40" x2="480" y2="380" />
      </g>
      {dark ? (
        /* Wireframe Container Truck Chassis Schematic */
        <g stroke={strokeColor} strokeWidth="1.5">
          <rect x="210" y="95" width="320" height="175" rx="4" />
          <line x1="250" y1="95" x2="250" y2="270" strokeOpacity="0.45" />
          <line x1="290" y1="95" x2="290" y2="270" strokeOpacity="0.45" />
          <line x1="330" y1="95" x2="330" y2="270" strokeOpacity="0.45" />
          <line x1="370" y1="95" x2="370" y2="270" strokeOpacity="0.45" />
          <line x1="410" y1="95" x2="410" y2="270" strokeOpacity="0.45" />
          <line x1="450" y1="95" x2="450" y2="270" strokeOpacity="0.45" />
          <line x1="490" y1="95" x2="490" y2="270" strokeOpacity="0.45" />
          {/* Cab */}
          <path d="M85 270V165L125 120H202V270H85Z" />
          <rect x="118" y="140" width="62" height="52" stroke={subStroke} />
          {/* Chassis & Axles */}
          <line x1="75" y1="278" x2="540" y2="278" />
          <circle cx="145" cy="292" r="26" />
          <circle cx="145" cy="292" r="12" stroke={subStroke} />
          <circle cx="425" cy="292" r="26" />
          <circle cx="425" cy="292" r="12" stroke={subStroke} />
          <circle cx="490" cy="292" r="26" />
          <circle cx="490" cy="292" r="12" stroke={subStroke} />
        </g>
      ) : (
        /* Wireframe Cargo Pallet Load Distribution Schematic */
        <g stroke={strokeColor} strokeWidth="1.5">
          <rect x="110" y="105" width="175" height="105" />
          <rect x="110" y="210" width="175" height="90" />
          <rect x="295" y="118" width="190" height="92" />
          <rect x="295" y="210" width="190" height="90" />
          {/* Strapping Tension Diagonals */}
          <line x1="110" y1="105" x2="285" y2="210" stroke={subStroke} />
          <line x1="285" y1="105" x2="110" y2="210" stroke={subStroke} />
          <line x1="295" y1="118" x2="485" y2="210" stroke="#E44620" />
          <line x1="485" y1="118" x2="295" y2="210" stroke="#E44620" />
          {/* Pallet Base Skids */}
          <rect x="100" y="300" width="395" height="20" stroke="#E44620" />
        </g>
      )}
    </svg>
  );
}

export function HomeHeroSplit() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [leftSpot, setLeftSpot] = useState({ x: 50, y: 50, active: false });
  const [rightSpot, setRightSpot] = useState({ x: 50, y: 50, active: false });

  const updateSpot = (
    e: React.PointerEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>,
    setter: React.Dispatch<React.SetStateAction<{ x: number; y: number; active: boolean }>>
  ) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setter({ x, y, active: true });
  };

  return (
    <section
      aria-label="Fleet and Shipper Entry"
      className="hero-split-container relative flex flex-col lg:flex-row min-h-[88vh] lg:min-h-[94vh] pt-[70px] lg:pt-0"
    >
      {/* Left Panel: Dark Obsidian — Book Fleet (with X-Ray Cursor Spotlight + Flex Expansion) */}
      <div
        ref={leftRef}
        onPointerMove={(e) => updateSpot(e, leftRef, setLeftSpot)}
        onPointerLeave={() => setLeftSpot((prev) => ({ ...prev, active: false }))}
        className="hero-side relative bg-[#000000] text-white flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-10 lg:pt-28 pb-10 lg:pb-14 overflow-hidden"
      >
        <div className="relative w-full aspect-[4/3] max-w-[580px] mx-auto my-2 lg:my-auto">
          {/* Base Studio Image */}
          <Image
            src="/images/studio/hero-dark-truck.jpg"
            alt="Modern closed-container heavy truck in obsidian studio lighting"
            fill
            priority
            className="object-contain object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Interactive X-Ray Blueprint Spotlight Layer (mirrors Registix hero-split__xray) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#070707]/92 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: leftSpot.active ? 1 : 0,
              maskImage: `radial-gradient(155px circle at ${leftSpot.x}% ${leftSpot.y}%, black 40%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(155px circle at ${leftSpot.x}% ${leftSpot.y}%, black 40%, transparent 100%)`,
            }}
          >
            <XRayTruckBlueprint dark />
          </div>
        </div>

        <div className="relative z-10 mt-6 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white/5 text-white border border-[#E44620]/70"
              style={{ "--pill-delay": "0ms" } as React.CSSProperties}
            >
              ALL OVER INDIA
            </span>
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white/5 text-white border border-[#E44620]/70"
              style={{ "--pill-delay": "80ms" } as React.CSSProperties}
            >
              CONTAINER &amp; OPEN FTL
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="hero-subtitle-expand font-mono-tech text-xs uppercase tracking-[0.14em] text-[#E44620] mb-1.5">
                BHARATBENZ CONTAINER &amp; ASHOK LEYLAND FLEET
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
                Book Fleet
              </h1>
            </div>
            <NeswButton href="/services" variant="accent" size="lg" iconMode="arrow">
              Explore Fleet
            </NeswButton>
          </div>
        </div>
      </div>

      {/* Right Panel: Light Chalk — Ship Cargo */}
      <div
        ref={rightRef}
        onPointerMove={(e) => updateSpot(e, rightRef, setRightSpot)}
        onPointerLeave={() => setRightSpot((prev) => ({ ...prev, active: false }))}
        className="hero-side relative bg-[#F5F5F5] text-[#141414] flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-10 lg:pt-28 pb-10 lg:pb-14 overflow-hidden border-t lg:border-t-0 lg:border-l border-[#141414]/10"
      >
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4 lg:mb-0">
          <span className="inline-flex items-center gap-2 bg-white border border-[#141414]/12 px-3 py-1.5 rounded-full font-mono-tech text-[11px] font-medium text-[#141414] shadow-xs">
            <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
            AADHAAR &amp; GST VERIFIED
          </span>
          <span className="inline-flex items-center gap-1.5 bg-[#141414] text-white px-3 py-1.5 rounded-full font-mono-tech text-[11px]">
            <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
            {BRAND.ratingScore} ({BRAND.ratingCount}) &bull;{" "}
            {BRAND.completedLoads.toLocaleString("en-IN")}+ LOADS
          </span>
        </div>

        <div className="relative w-full aspect-[4/3] max-w-[540px] mx-auto my-2 lg:my-auto">
          <Image
            src="/images/studio/hero-light-cargo.jpg"
            alt="Strapped export cargo pallets and steel industrial crates"
            fill
            priority
            className="object-contain object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Interactive Blueprint Wireframe X-Ray Reveal */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#EFEFEF]/95 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: rightSpot.active ? 1 : 0,
              maskImage: `radial-gradient(155px circle at ${rightSpot.x}% ${rightSpot.y}%, black 40%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(155px circle at ${rightSpot.x}% ${rightSpot.y}%, black 40%, transparent 100%)`,
            }}
          >
            <XRayTruckBlueprint dark={false} />
          </div>
        </div>

        <div className="relative z-10 mt-6 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white text-[#141414] border border-[#141414]/25"
              style={{ "--pill-delay": "0ms" } as React.CSSProperties}
            >
              METTUR • SALEM HUB
            </span>
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white text-[#141414] border border-[#141414]/25"
              style={{ "--pill-delay": "80ms" } as React.CSSProperties}
            >
              GSTIN {BRAND.gstin}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="hero-subtitle-expand font-mono-tech text-xs uppercase tracking-[0.14em] text-[#E44620] mb-1.5">
                DIRECT FACTORY DISPATCH • ZERO MIDDLEMEN
              </p>
              <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#141414]">
                Ship Cargo
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <NeswButton href="/shippers" variant="dark" size="lg">
                For Shippers
              </NeswButton>
              <Link
                href="/contact"
                className="font-mono-tech text-xs uppercase tracking-wider underline underline-offset-4 text-[#141414] hover:text-[#E44620] px-2 py-2"
              >
                Quick Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
