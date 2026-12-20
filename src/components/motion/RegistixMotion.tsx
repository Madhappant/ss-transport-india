"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  AnimatePresence,
} from "motion/react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-[#F5B727] via-[#F2541B] to-[#8C2E20] pointer-events-none"
      style={{ scaleX: smoothScale }}
    />
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
  formatIndian?: boolean;
  className?: string;
}

export function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
  formatIndian = true,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState<number>(target);

  useEffect(() => {
    if (prefersReduced || !inView) return;
    let rafId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, prefersReduced]);

  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : formatIndian
        ? Math.round(val).toLocaleString("en-IN")
        : String(Math.round(val));

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
}

interface ScrambleTextProps {
  text: string;
  className?: string;
  indicator?: boolean;
  triggerKey?: string | number;
  speedMs?: number;
}

export function ScrambleText({
  text,
  className = "",
  indicator = false,
  triggerKey,
  speedMs = 20,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReduced || !inView) return;

    let frame = 0;
    const totalChars = text.length;
    const stepSize = Math.max(2, Math.ceil(totalChars / 10));

    const id = window.setInterval(() => {
      frame += stepSize;
      const revealed = Math.min(frame, totalChars);
      let next = "";
      for (let i = 0; i < totalChars; i++) {
        const ch = text[i];
        if (i < revealed || ch === " " || ch === "•" || ch === "/" || ch === "-") {
          next += ch;
        } else if (i < revealed + 3) {
          next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        } else {
          next += ch === ch.toUpperCase() ? SCRAMBLE_CHARS[Math.floor(Math.random() * 26)] : " ";
        }
      }
      setDisplay(next);
      if (revealed >= totalChars) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, speedMs);

    return () => window.clearInterval(id);
  }, [text, inView, triggerKey, prefersReduced, speedMs]);

  return (
    <span ref={ref} className={`inline-flex items-center gap-2 ${className}`}>
      {indicator && (
        <span
          className="w-[7px] h-[7px] bg-[#F2541B] inline-block shrink-0"
          aria-hidden="true"
        />
      )}
      <span>{prefersReduced ? text : display}</span>
    </span>
  );
}

interface LineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function LineReveal({
  children,
  className = "",
  delay = 0,
}: LineRevealProps) {
  const outerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(outerRef, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span ref={outerRef} className={`block overflow-hidden pb-1 -mb-1 ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "100%", opacity: 0.15 }}
        animate={inView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.15 }}
        transition={{
          duration: 0.65,
          delay,
          ease: [0.625, 0.05, 0, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface RedWipeWordCycleProps {
  words: string[];
  className?: string;
  intervalMs?: number;
}

export function RedWipeWordCycle({
  words,
  className = "",
  intervalMs = 3000,
}: RedWipeWordCycleProps) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "cover" | "uncover">("idle");

  useEffect(() => {
    if (prefersReduced || words.length <= 1) return;

    const timer = window.setInterval(() => {
      setPhase("cover");
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setPhase("uncover");
        window.setTimeout(() => {
          setPhase("idle");
        }, 380);
      }, 340);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [words.length, intervalMs, prefersReduced]);

  return (
    <span className={`relative inline-block px-1.5 align-baseline ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={false}
          animate={{ opacity: 1 }}
          className="text-[#F2541B] inline-block"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="absolute inset-y-1 inset-x-0 bg-gradient-to-r from-[#F5B727] to-[#F2541B] pointer-events-none"
          style={{
            transformOrigin: phase === "uncover" ? "100% 50%" : "0% 50%",
            transform: phase === "cover" ? "scaleX(1)" : "scaleX(0)",
            transition: "transform 0.34s cubic-bezier(0.625, 0.05, 0, 1)",
          }}
        />
      )}
    </span>
  );
}

interface AnimatedCharsTextProps {
  text: string;
}

export function AnimatedCharsText({ text }: AnimatedCharsTextProps) {
  return (
    <span className="btn-chars-wrap" aria-label={text}>
      {text.split("").map((ch, idx) => (
        <span key={`${ch}-${idx}`} className="btn-char-col" aria-hidden="true">
          <span
            className="btn-char-track"
            style={{ "--char-delay": `${idx * 12}ms` } as React.CSSProperties}
          >
            <span className="leading-[1.25em] h-[1.25em] block">
              {ch === " " ? "\u00A0" : ch}
            </span>
            <span className="leading-[1.25em] h-[1.25em] block">
              {ch === " " ? "\u00A0" : ch}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}

interface DottedSpotlightGridProps {
  children: React.ReactNode;
  className?: string;
}

export function DottedSpotlightGrid({
  children,
  className = "",
}: DottedSpotlightGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative bg-[#F6F6F4] overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(14, 14, 16, 0.08) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          backgroundImage:
            "radial-gradient(rgba(242, 84, 27, 0.4) 1.25px, transparent 1.25px)",
          backgroundSize: "20px 20px",
          maskImage: `radial-gradient(250px circle at ${coords.x}% ${coords.y}%, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(250px circle at ${coords.x}% ${coords.y}%, black 0%, transparent 100%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface SpotlightBentoCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightBentoCard({
  children,
  className = "",
}: SpotlightBentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      ref={cardRef}
      onPointerMove={(e) => {
        const el = cardRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        setSpot({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setSpot((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-xl bg-[#141417] border border-white/10 transition-colors hover:border-[#F2541B]/50 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(245, 183, 39, 0.12), rgba(242, 84, 27, 0.06) 40%, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
