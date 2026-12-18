import React from "react";

interface BrandCrestProps {
  compact?: boolean;
  darkSurface?: boolean;
  className?: string;
}

export function BrandCrest({
  compact = false,
  darkSurface = true,
  className = "",
}: BrandCrestProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      translate="no"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Chamfered industrial shield frame */}
        <path
          d="M6 2H34V30L30 34H2V6L6 2Z"
          fill="#E44620"
        />
        {/* Dynamic forward speed chevrons / SS road mark */}
        <path
          d="M9 12H23L20 16H13L11.5 18H21.5L18 24H8L11 20H16.5L18 18H8.5L9 12Z"
          fill="#FFFFFF"
        />
        <path
          d="M23 12H28L24.5 24H20L23 12Z"
          fill="#141414"
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-sm sm:text-base font-bold tracking-tight uppercase ${
              darkSurface ? "text-white" : "text-[#141414]"
            }`}
          >
            S.S <span className="text-[#E44620]">TRANSPORT</span>
          </span>
          <span
            className={`font-mono-tech text-[9px] tracking-[0.18em] uppercase mt-0.5 ${
              darkSurface ? "text-[#A19994]" : "text-[#665F5B]"
            }`}
          >
            ALL OVER INDIA
          </span>
        </span>
      )}
    </span>
  );
}
