"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Clock, Truck, MapPin } from "lucide-react";
import { BevelBadge } from "@/components/ui/BevelBadge";
import { NeswButton } from "@/components/ui/NeswButton";
import { LineReveal, ScrambleText } from "@/components/motion/RegistixMotion";

interface HubNode {
  id: string;
  city: string;
  state: string;
  x: number;
  y: number;
  transit: string;
  fleet: string;
  laneNote: string;
}

const ORIGIN_HUB = { x: 206, y: 404, label: "Mettur Dam / Salem" };

const HUB_NODES: HubNode[] = [
  {
    id: "chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    x: 245,
    y: 382,
    transit: "10 – 16 hrs",
    fleet: "Container & Open FTL",
    laneNote: "Direct port link (Ennore / Chennai) & Sriperumbudur industrial parks.",
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    x: 192,
    y: 368,
    transit: "8 – 14 hrs",
    fleet: "BharatBenz Container",
    laneNote: "Fast NH-44 corridor connecting Salem factories with Peenya & Hosur.",
  },
  {
    id: "kochi",
    city: "Kochi",
    state: "Kerala",
    x: 170,
    y: 422,
    transit: "12 – 18 hrs",
    fleet: "Closed Container FTL",
    laneNote: "Weather-sealed container movement via Coimbatore–Palakkad corridor.",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    x: 222,
    y: 300,
    transit: "20 – 30 hrs",
    fleet: "Container & Flatbed",
    laneNote: "Scheduled industrial and pharma-safe deliveries north along NH-44.",
  },
  {
    id: "mumbai",
    city: "Mumbai / Pune",
    state: "Maharashtra",
    x: 150,
    y: 274,
    transit: "48 – 72 hrs",
    fleet: "20ft/32ft Container & Open",
    laneNote: "High-demand West India industrial corridor serving Chakan & JNPT.",
  },
  {
    id: "ahmedabad",
    city: "Ahmedabad",
    state: "Gujarat",
    x: 120,
    y: 215,
    transit: "54 – 78 hrs",
    fleet: "Closed Container & Heavy Open",
    laneNote: "Chemical, textile, and engineering cargo connecting TN & Gujarat.",
  },
  {
    id: "delhi",
    city: "Delhi NCR",
    state: "North India",
    x: 194,
    y: 120,
    transit: "4 – 5 days",
    fleet: "Multi-Axle Open & Container",
    laneNote: "Long-haul highway dispatch to Gurgaon, Bhiwadi, Noida & Jaipur.",
  },
  {
    id: "kolkata",
    city: "Kolkata",
    state: "West Bengal",
    x: 344,
    y: 242,
    transit: "4 – 6 days",
    fleet: "Heavy Open & Container FTL",
    laneNote: "East Coast highway lane for metals, machinery & bulk FTL.",
  },
];

function buildCurvePath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const curveOffset = Math.min(48, Math.hypot(dx, dy) * 0.22);
  const cx = mx - (dy > 0 ? curveOffset : -curveOffset) * 0.5;
  const cy = my - curveOffset;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export function PanIndiaRouteMap() {
  const [selectedId, setSelectedId] = useState<string>("mumbai");
  const prefersReduced = useReducedMotion();
  const active = HUB_NODES.find((h) => h.id === selectedId) ?? HUB_NODES[0];

  return (
    <section className="py-20 sm:py-28 bg-blueprint-grid-dark text-white border-y border-white/10 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Interactive SVG India Route Map */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl bg-[#0D1016] border border-white/12 p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#F5B727]">
                LIVE CORRIDOR NETWORK
              </span>
              <span className="font-mono-tech text-[11px] text-[#A59D97]">
                CLICK ANY CITY NODE
              </span>
            </div>

            <svg
              viewBox="0 0 460 500"
              className="w-full h-auto max-h-[460px]"
              role="img"
              aria-label="Pan-India freight route map radiating from Mettur Dam and Salem"
            >
              {/* Stylized India Geographic Silhouette */}
              <path
                d="M192 42 L226 52 L248 80 L236 106 L278 134 L318 168 L368 172 L404 190 L422 214 L390 236 L360 228 L348 256 L320 288 L280 326 L256 368 L244 410 L214 452 L192 464 L172 424 L152 368 L138 308 L112 276 L92 228 L72 206 L108 182 L134 150 L152 108 L168 72 Z"
                fill="rgba(255,255,255,0.035)"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.5"
              />

              {/* Curved Animated Highway Arcs from Salem / Mettur Hub */}
              {HUB_NODES.map((hub) => {
                const isSelected = hub.id === selectedId;
                const d = buildCurvePath(ORIGIN_HUB.x, ORIGIN_HUB.y, hub.x, hub.y);
                return (
                  <g key={`arc-${hub.id}`}>
                    <path
                      d={d}
                      fill="none"
                      stroke={isSelected ? "#F5B727" : "rgba(242,84,27,0.32)"}
                      strokeWidth={isSelected ? 2.4 : 1.2}
                      className={isSelected && !prefersReduced ? "route-arc-animated" : ""}
                    />
                    {/* Traveling glowing cargo pulse dot */}
                    {isSelected && !prefersReduced && (
                      <circle r="4.5" fill="#F5B727">
                        <animateMotion dur="2.2s" repeatCount="indefinite" path={d} />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Destination City Nodes */}
              {HUB_NODES.map((hub) => {
                const isSelected = hub.id === selectedId;
                return (
                  <g
                    key={hub.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(hub.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select corridor to ${hub.city}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(hub.id);
                      }
                    }}
                  >
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isSelected ? 11 : 7}
                      fill={isSelected ? "rgba(245,183,39,0.22)" : "rgba(242,84,27,0.12)"}
                    />
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isSelected ? 5 : 3.5}
                      fill={isSelected ? "#F5B727" : "#F2541B"}
                    />
                    <text
                      x={hub.x + (hub.x > 260 ? -10 : 10)}
                      y={hub.y + 4}
                      textAnchor={hub.x > 260 ? "end" : "start"}
                      className="font-mono-tech"
                      fontSize={isSelected ? "11.5" : "10"}
                      fontWeight={isSelected ? "600" : "400"}
                      fill={isSelected ? "#FFFFFF" : "#A59D97"}
                    >
                      {hub.city}
                    </text>
                  </g>
                );
              })}

              {/* Origin Hub: Mettur Dam / Salem */}
              <g>
                <circle
                  cx={ORIGIN_HUB.x}
                  cy={ORIGIN_HUB.y}
                  r="8"
                  fill="none"
                  stroke="#F2541B"
                  strokeWidth="1.5"
                  className={prefersReduced ? "" : "hub-ping"}
                />
                <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="6" fill="#F2541B" stroke="#FFFFFF" strokeWidth="1.5" />
                <text
                  x={ORIGIN_HUB.x + 12}
                  y={ORIGIN_HUB.y + 18}
                  className="font-mono-tech"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#F5B727"
                >
                  METTUR / SALEM HUB
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Right Interactive Lane Selector & Active Route Card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-4">
            <BevelBadge variant="accent">
              <ScrambleText text="PAN-INDIA ROUTE INTELLIGENCE" indicator />
            </BevelBadge>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08]">
              <LineReveal>One origin hub. Direct lanes nationwide.</LineReveal>
            </h2>
          </div>

          {/* Active Route Spec Panel */}
          <motion.div
            key={active.id}
            initial={prefersReduced ? false : { opacity: 0.4, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="rounded-2xl bg-[#17171A] border border-[#F5B727]/35 p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#F5B727] font-mono-tech text-xs uppercase tracking-wider">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                METTUR / SALEM &rarr; {active.city.toUpperCase()}
              </div>
              <span className="font-mono-tech text-[11px] text-[#A59D97]">{active.state}</span>
            </div>
            <p className="text-sm sm:text-base text-[#D4D0CD] leading-relaxed">{active.laneNote}</p>
            <div className="flex flex-wrap gap-6 pt-3 border-t border-white/10 text-xs font-mono-tech">
              <span className="inline-flex items-center gap-2 text-white">
                <Clock className="w-4 h-4 text-[#F2541B]" aria-hidden="true" />
                {active.transit}
              </span>
              <span className="inline-flex items-center gap-2 text-white">
                <Truck className="w-4 h-4 text-[#F5B727]" aria-hidden="true" />
                {active.fleet}
              </span>
            </div>
          </motion.div>

          {/* Selectable City Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {HUB_NODES.map((hub) => {
              const isSelected = hub.id === selectedId;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedId(hub.id)}
                  className={`relative px-3 py-2.5 min-h-[42px] rounded-lg font-mono-tech text-[11px] uppercase tracking-wider cursor-pointer transition-colors border ${
                    isSelected
                      ? "text-[#0E0E10] font-semibold border-[#F5B727]"
                      : "text-[#D4D0CD] bg-white/5 border-white/12 hover:border-[#F2541B]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="route-city-active"
                      transition={prefersReduced ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F5B727]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{hub.city}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <NeswButton href="/contact?type=contract" variant="accent" size="lg">
              Request Lane Rate
            </NeswButton>
          </div>
        </div>
      </div>
    </section>
  );
}
