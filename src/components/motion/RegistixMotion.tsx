"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, AnimatePresence } from "motion/react";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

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
          className="w-[7px] h-[7px] bg-[#E44620] inline-block shrink-0"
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
          className="text-[#E44620] inline-block"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="absolute inset-y-1 inset-x-0 bg-[#E44620] pointer-events-none"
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
      className={`relative bg-[#F5F5F5] overflow-hidden ${className}`}
    >
      {/* Base 20px matrix grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(20, 20, 20, 0.08) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      {/* Cursor spotlight matrix reveal */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          backgroundImage:
            "radial-gradient(rgba(228, 70, 32, 0.35) 1.25px, transparent 1.25px)",
          backgroundSize: "20px 20px",
          maskImage: `radial-gradient(240px circle at ${coords.x}% ${coords.y}%, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(240px circle at ${coords.x}% ${coords.y}%, black 0%, transparent 100%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
