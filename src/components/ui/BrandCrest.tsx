import React from "react";
import { SiteImage } from "./SiteImage";

interface BrandCrestProps {
  compact?: boolean;
  darkSurface?: boolean;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
}

export function BrandCrest({
  compact = false,
  size = "md",
  priority = false,
  className = "",
}: BrandCrestProps) {
  if (compact) {
    const dims =
      size === "lg"
        ? "h-11 w-auto"
        : size === "sm"
          ? "h-6 w-auto"
          : "h-7 w-auto";
    return (
      <span className={`inline-flex items-center select-none ${className}`} translate="no">
        <SiteImage
          src="/images/brand/ss-logo-mark.png"
          alt="S.S Transport"
          width={140}
          height={36}
          priority={priority}
          className={`${dims} object-contain drop-shadow-[0_2px_8px_rgba(245,183,39,0.22)]`}
        />
      </span>
    );
  }

  const fullDims =
    size === "lg"
      ? "h-16 sm:h-20 w-auto"
      : size === "sm"
        ? "h-9 w-auto"
        : "h-10 sm:h-11 w-auto";

  return (
    <span className={`inline-flex items-center select-none ${className}`} translate="no">
      <SiteImage
        src="/images/brand/ss-logo-full.png"
        alt="S.S Transport"
        width={220}
        height={76}
        priority={priority}
        className={`${fullDims} object-contain drop-shadow-[0_2px_10px_rgba(242,84,27,0.2)]`}
      />
    </span>
  );
}
