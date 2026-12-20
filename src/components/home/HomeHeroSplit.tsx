"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ShieldCheck, Star } from "lucide-react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { BRAND } from "@/data/brand";
import { NeswButton } from "@/components/ui/NeswButton";

function XRayTruckBlueprint({ dark }: { dark: boolean }) {
  const strokeColor = dark ? "#F5B727" : "#141414";
  const subStroke = dark ? "rgba(242,84,27,0.65)" : "rgba(242,84,27,0.6)";

  return (
    <svg
      viewBox="0 0 600 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-full"
    >
      <g stroke={subStroke} strokeWidth="0.6" strokeDasharray="4 4">
        <line x1="40" y1="90" x2="560" y2="90" />
        <line x1="40" y1="320" x2="560" y2="320" />
        <line x1="120" y1="40" x2="120" y2="380" />
        <line x1="480" y1="40" x2="480" y2="380" />
      </g>
      {dark ? (
        <g stroke={strokeColor} strokeWidth="1.5">
          {/* Aerodynamic fairing schematic */}
          <path d="M120 120 L185 68 L206 120 Z" stroke="#F2541B" />
          <rect x="210" y="95" width="320" height="175" rx="3" />
          <line x1="210" y1="118" x2="530" y2="118" strokeOpacity="0.65" />
          <line x1="210" y1="248" x2="530" y2="248" strokeOpacity="0.65" />
          {[250, 290, 330, 370, 410, 450, 490].map((x) => (
            <line key={x} x1={x} y1="118" x2={x} y2="248" strokeOpacity="0.35" />
          ))}
          <path d="M85 270V165L125 120H202V270H85Z" />
          <rect x="118" y="140" width="62" height="52" stroke={subStroke} />
          <line x1="75" y1="278" x2="540" y2="278" />
          <circle cx="145" cy="292" r="26" />
          <circle cx="145" cy="292" r="12" stroke={subStroke} />
          <circle cx="425" cy="292" r="26" />
          <circle cx="425" cy="292" r="12" stroke={subStroke} />
          <circle cx="490" cy="292" r="26" />
          <circle cx="490" cy="292" r="12" stroke={subStroke} />
        </g>
      ) : (
        <g stroke={strokeColor} strokeWidth="1.5">
          <rect x="110" y="105" width="175" height="105" />
          <rect x="110" y="210" width="175" height="90" />
          <rect x="295" y="118" width="190" height="92" />
          <rect x="295" y="210" width="190" height="90" />
          <line x1="110" y1="105" x2="285" y2="210" stroke={subStroke} />
          <line x1="285" y1="105" x2="110" y2="210" stroke={subStroke} />
          <line x1="295" y1="118" x2="485" y2="210" stroke="#F2541B" />
          <line x1="485" y1="118" x2="295" y2="210" stroke="#F2541B" />
          <rect x="100" y="300" width="395" height="20" stroke="#F2541B" />
        </g>
      )}
    </svg>
  );
}

export function HomeHeroSplit() {
  const prefersReduced = useReducedMotion();
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [leftSpot, setLeftSpot] = useState({ x: 50, y: 50, active: false });
  const [rightSpot, setRightSpot] = useState({ x: 50, y: 50, active: false });

  // Subtle GPU mouse-driven parallax depth on hero renders
  const leftPX = useMotionValue(0);
  const leftPY = useMotionValue(0);
  const leftSpringX = useSpring(leftPX, { stiffness: 120, damping: 20 });
  const leftSpringY = useSpring(leftPY, { stiffness: 120, damping: 20 });

  const rightPX = useMotionValue(0);
  const rightPY = useMotionValue(0);
  const rightSpringX = useSpring(rightPX, { stiffness: 120, damping: 20 });
  const rightSpringY = useSpring(rightPY, { stiffness: 120, damping: 20 });

  const updateSpot = (
    e: React.PointerEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>,
    setter: React.Dispatch<React.SetStateAction<{ x: number; y: number; active: boolean }>>,
    mvX: typeof leftPX,
    mvY: typeof leftPY
  ) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setter({ x: xPct, y: yPct, active: true });
    if (!prefersReduced) {
      mvX.set((xPct - 50) * -0.18);
      mvY.set((yPct - 50) * -0.14);
    }
  };

  return (
    <section
      aria-label="Fleet and Shipper Entry"
      className="hero-split-container relative flex flex-col lg:flex-row min-h-[88vh] lg:min-h-[95vh] pt-[70px] lg:pt-0"
    >
      {/* Left Panel: Obsidian Black — Master SS TRANSPORT BharatBenz Container */}
      <div
        ref={leftRef}
        onPointerMove={(e) => updateSpot(e, leftRef, setLeftSpot, leftPX, leftPY)}
        onPointerLeave={() => {
          setLeftSpot((prev) => ({ ...prev, active: false }));
          leftPX.set(0);
          leftPY.set(0);
        }}
        className="hero-side studio-grain relative bg-[#050505] text-white flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-10 lg:pt-28 pb-10 lg:pb-14 overflow-hidden"
      >
        {/* Subtle Warm Ambient Rim Glow behind the truck */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[55%] rounded-full bg-[#8C2E20]/18 blur-[100px] pointer-events-none"
        />

        <motion.div
          style={prefersReduced ? undefined : { x: leftSpringX, y: leftSpringY }}
          className="relative z-10 w-full aspect-[4/3] max-w-[610px] mx-auto my-2 lg:my-auto"
        >
          <Image
            src="/images/studio/ss-hero-master-dark.jpg"
            alt="SS Transport BharatBenz white cab and oxide-red closed container truck in studio"
            fill
            priority
            className="object-contain object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Seamless dark vignette masking studio edges */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 72% 72% at 50% 50%, transparent 62%, #050505 100%)",
            }}
          />

          {/* Interactive X-Ray Blueprint Spotlight Layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#070709]/92 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: leftSpot.active ? 1 : 0,
              maskImage: `radial-gradient(160px circle at ${leftSpot.x}% ${leftSpot.y}%, black 38%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(160px circle at ${leftSpot.x}% ${leftSpot.y}%, black 38%, transparent 100%)`,
            }}
          >
            <XRayTruckBlueprint dark />
          </div>
        </motion.div>

        <div className="relative z-10 mt-6 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white/5 text-white border border-[#F2541B]/70"
              style={{ "--pill-delay": "0ms" } as React.CSSProperties}
            >
              ALL OVER INDIA
            </span>
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white/5 text-white border border-[#F5B727]/60"
              style={{ "--pill-delay": "80ms" } as React.CSSProperties}
            >
              CONTAINER &amp; FLATBED ODC
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="hero-subtitle-expand font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F5B727] mb-1.5">
                BHARATBENZ FLEET &bull; EST. {BRAND.establishedYear}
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
        onPointerMove={(e) => updateSpot(e, rightRef, setRightSpot, rightPX, rightPY)}
        onPointerLeave={() => {
          setRightSpot((prev) => ({ ...prev, active: false }));
          rightPX.set(0);
          rightPY.set(0);
        }}
        className="hero-side relative bg-[#F6F6F4] text-[#0E0E10] flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-10 lg:pt-28 pb-10 lg:pb-14 overflow-hidden border-t lg:border-t-0 lg:border-l border-[#0E0E10]/10"
      >
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4 lg:mb-0">
          <span className="inline-flex items-center gap-2 bg-white border border-[#0E0E10]/12 px-3 py-1.5 rounded-full font-mono-tech text-[11px] font-medium text-[#0E0E10] shadow-xs">
            <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
            AADHAAR &amp; GST VERIFIED
          </span>
          <span className="inline-flex items-center gap-1.5 bg-[#0E0E10] text-white px-3 py-1.5 rounded-full font-mono-tech text-[11px]">
            <Star className="w-3.5 h-3.5 fill-[#F5B727] text-[#F5B727]" aria-hidden="true" />
            {BRAND.ratingScore} ({BRAND.ratingCount}) &bull;{" "}
            {BRAND.completedLoads.toLocaleString("en-IN")}+ LOADS
          </span>
        </div>

        <motion.div
          style={prefersReduced ? undefined : { x: rightSpringX, y: rightSpringY }}
          className="relative z-10 w-full aspect-[4/3] max-w-[540px] mx-auto my-2 lg:my-auto"
        >
          <Image
            src="/images/studio/ss-hero-light-cargo.jpg"
            alt="Industrial steel flanged components, crates, and pallets strapped with amber and orange belts"
            fill
            priority
            className="object-contain object-center mix-blend-multiply"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#EFEFED]/95 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: rightSpot.active ? 1 : 0,
              maskImage: `radial-gradient(160px circle at ${rightSpot.x}% ${rightSpot.y}%, black 38%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(160px circle at ${rightSpot.x}% ${rightSpot.y}%, black 38%, transparent 100%)`,
            }}
          >
            <XRayTruckBlueprint dark={false} />
          </div>
        </motion.div>

        <div className="relative z-10 mt-6 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white text-[#0E0E10] border border-[#0E0E10]/20"
              style={{ "--pill-delay": "0ms" } as React.CSSProperties}
            >
              METTUR • SALEM HUB
            </span>
            <span
              className="pill-fill bevel-badge px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] bg-white text-[#0E0E10] border border-[#0E0E10]/20"
              style={{ "--pill-delay": "80ms" } as React.CSSProperties}
            >
              GSTIN {BRAND.gstin}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="hero-subtitle-expand font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F2541B] mb-1.5">
                DIRECT FACTORY DISPATCH &bull; ZERO MIDDLEMEN
              </p>
              <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#0E0E10]">
                Ship Cargo
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <NeswButton href="/shippers" variant="dark" size="lg">
                For Shippers
              </NeswButton>
              <Link
                href="/contact"
                className="font-mono-tech text-xs uppercase tracking-wider underline underline-offset-4 text-[#0E0E10] hover:text-[#F2541B] px-2 py-2"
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
