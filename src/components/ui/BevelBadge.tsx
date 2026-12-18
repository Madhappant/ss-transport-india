import React from "react";

interface BevelBadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "dark" | "light" | "outline-dark" | "outline-light";
  className?: string;
}

export function BevelBadge({
  children,
  variant = "accent",
  className = "",
}: BevelBadgeProps) {
  const styles: Record<NonNullable<BevelBadgeProps["variant"]>, string> = {
    accent: "bg-[#E44620] text-white",
    dark: "bg-[#141414] text-white",
    light: "bg-white text-[#141414]",
    "outline-dark": "bg-white/5 text-white border border-[#E44620]/70",
    "outline-light": "bg-white text-[#141414] border border-[#141414]/25",
  };

  return (
    <span
      className={`bevel-badge inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
