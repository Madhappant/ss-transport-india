"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ShieldCheck, Star } from "lucide-react";
import { SiteImage as Image } from "@/components/ui/SiteImage";
import { BRAND } from "@/data/brand";
import { NeswButton } from "@/components/ui/NeswButton";

export function HomeHeroSplit() {
  const prefersReduced = useReducedMotion();
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [leftSpot, setLeftSpot] = useState({ x: 50, y: 50, active: false });
  const [rightSpot, setRightSpot] = useState({ x: 50, y: 50, active: false });

  // Smooth mouse-driven parallax depth on hero renders
  const leftPX = useMotionValue(0);
  const leftPY = useMotionValue(0);
  const leftSpringX = useSpring(leftPX, { stiffness: 120, damping: 22 });
  const leftSpringY = useSpring(leftPY, { stiffness: 120, damping: 22 });

  const rightPX = useMotionValue(0);
  const rightPY = useMotionValue(0);
  const rightSpringX = useSpring(rightPX, { stiffness: 120, damping: 22 });
  const rightSpringY = useSpring(rightPY, { stiffness: 120, damping: 22 });

  const updateSpot = (
    e: React.PointerEvent<HTMLDivElement>,
    stageRef: React.RefObject<HTMLDivElement | null>,
    setter: React.Dispatch<React.SetStateAction<{ x: number; y: number; active: boolean }>>,
    mvX: typeof leftPX,
    mvY: typeof leftPY
  ) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setter({ x: xPct, y: yPct, active: true });
    if (!prefersReduced) {
      mvX.set((xPct - 50) * -0.14);
      mvY.set((yPct - 50) * -0.1);
    }
  };

  return (
    <section
      aria-label="Fleet and Shipper Entry"
      className="hero-split-container relative flex flex-col lg:flex-row min-h-[88vh] lg:min-h-[95vh] pt-[70px] lg:pt-0"
    >
      {/* Left Panel: Obsidian Black — Master SS TRANSPORT BharatBenz Container + Pixel-Aligned X-Ray */}
      <div
        onPointerLeave={() => {
          setLeftSpot((prev) => ({ ...prev, active: false }));
          leftPX.set(0);
          leftPY.set(0);
        }}
        className="hero-side studio-grain relative bg-[#050505] text-white flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-10 lg:pt-28 pb-10 lg:pb-14 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[55%] rounded-full bg-[#8C2E20]/18 blur-[100px] pointer-events-none"
        />

        <motion.div
          ref={leftRef}
          onPointerMove={(e) => updateSpot(e, leftRef, setLeftSpot, leftPX, leftPY)}
          onPointerLeave={() => {
            setLeftSpot((prev) => ({ ...prev, active: false }));
            leftPX.set(0);
            leftPY.set(0);
          }}
          style={prefersReduced ? undefined : { x: leftSpringX, y: leftSpringY }}
          className="relative z-10 w-full aspect-[4/3] max-w-[610px] mx-auto my-2 lg:my-auto cursor-crosshair"
        >
          {/* Base Master Hero Truck Render (Primary LCP image) */}
          <Image
            src="/images/studio/ss-hero-master-dark.webp"
            alt="S S Transport BharatBenz white cab and oxide-red closed container truck operating from Mettur Dam, Salem"
            fill
            priority
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="object-contain object-center select-none pointer-events-none"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Pixel-Aligned CAD X-Ray Wireframe Overlay (Exact 1:1 Truck Geometry!) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none will-change-[opacity,mask-image]"
            style={{
              opacity: leftSpot.active ? 1 : 0,
              transition: "opacity 0.25s ease",
              maskImage: `radial-gradient(175px circle at ${leftSpot.x}% ${leftSpot.y}%, black 52%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(175px circle at ${leftSpot.x}% ${leftSpot.y}%, black 52%, transparent 100%)`,
            }}
          >
            <Image
              src="/images/studio/ss-hero-master-xray.webp"
              alt=""
              fill
              loading="eager"
              decoding="async"
              className="object-contain object-center select-none"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Seamless dark vignette blending studio edges cleanly into #050505 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 74% 74% at 50% 50%, transparent 64%, #050505 100%)",
            }}
          />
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
              <h1 className="font-display text-3xl sm:text-4xl xl:text-[46px] font-semibold tracking-tight leading-[1.06] text-white">
                All-India FTL &amp; Container Transport
                <span className="block text-xl sm:text-2xl xl:text-[24px] font-medium text-[#F5B727] mt-1">
                  from Mettur Dam, Salem
                </span>
              </h1>
            </div>
            <NeswButton href="/services" variant="accent" size="lg" iconMode="arrow">
              Explore Fleet
            </NeswButton>
          </div>
        </div>
      </div>

      {/* Right Panel: Light Chalk — Ship Cargo + Pixel-Aligned CAD X-Ray */}
      <div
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
          ref={rightRef}
          onPointerMove={(e) => updateSpot(e, rightRef, setRightSpot, rightPX, rightPY)}
          onPointerLeave={() => {
            setRightSpot((prev) => ({ ...prev, active: false }));
            rightPX.set(0);
            rightPY.set(0);
          }}
          style={prefersReduced ? undefined : { x: rightSpringX, y: rightSpringY }}
          className="relative z-10 w-full aspect-[4/3] max-w-[560px] mx-auto my-2 lg:my-auto cursor-crosshair"
        >
          {/* Base Studio Cargo Render */}
          <Image
            src="/images/studio/ss-hero-light-cargo.webp"
            alt="Industrial steel flanged components, crates, and pallets strapped with amber and orange ratchet belts"
            fill
            loading="eager"
            decoding="async"
            className="object-contain object-center select-none pointer-events-none"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          {/* Pixel-Aligned CAD X-Ray Cutaway Overlay (Exact 1:1 Cargo Geometry!) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none will-change-[opacity,mask-image]"
            style={{
              opacity: rightSpot.active ? 1 : 0,
              transition: "opacity 0.25s ease",
              maskImage: `radial-gradient(175px circle at ${rightSpot.x}% ${rightSpot.y}%, black 52%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(175px circle at ${rightSpot.x}% ${rightSpot.y}%, black 52%, transparent 100%)`,
            }}
          >
            <Image
              src="/images/studio/ss-hero-light-cargo-xray.webp"
              alt=""
              fill
              loading="eager"
              decoding="async"
              className="object-contain object-center select-none"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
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
