import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedCharsText } from "@/components/motion/RegistixMotion";

interface NeswButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "dark" | "light" | "accent";
  size?: "md" | "lg";
  iconMode?: "nesw" | "arrow";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function NeswButton({
  href,
  onClick,
  children,
  variant = "light",
  size = "md",
  iconMode = "nesw",
  className = "",
  type = "button",
  disabled = false,
}: NeswButtonProps) {
  const containerStyles = {
    dark: "bg-[#141414] text-white border border-white/15 hover:border-[#E44620]",
    light: "bg-white text-[#141414] border border-[#141414]/15 hover:border-[#E44620]",
    accent: "bg-[#E44620] text-white border border-[#E44620] hover:bg-[#C23514]",
  }[variant];

  const boxStyles = {
    dark: "bg-[#E44620] text-white",
    light: "bg-[#E44620] text-white",
    accent: "bg-[#141414] text-white",
  }[variant];

  const padding =
    size === "lg" ? "pl-5 pr-2 py-2 min-h-[52px]" : "pl-4 pr-1.5 py-1.5 min-h-[44px]";
  const labelText = typeof children === "string" ? children : null;

  const inner = (
    <>
      <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.1em] pr-4">
        {labelText ? <AnimatedCharsText text={labelText} /> : children}
      </span>

      {iconMode === "nesw" ? (
        <span className={`btn-icon-nesw ${boxStyles}`} aria-hidden="true">
          <span className="btn-icon-nesw__square">
            <span className="btn-icon-nesw__dot btn-icon-nesw__dot--n">
              <span className="btn-icon-nesw__bar" />
            </span>
            <span className="btn-icon-nesw__dot btn-icon-nesw__dot--e">
              <span className="btn-icon-nesw__bar" />
            </span>
            <span className="btn-icon-nesw__dot btn-icon-nesw__dot--s">
              <span className="btn-icon-nesw__bar" />
            </span>
            <span className="btn-icon-nesw__dot btn-icon-nesw__dot--w">
              <span className="btn-icon-nesw__bar" />
            </span>
          </span>
        </span>
      ) : (
        <span
          className={`btn-icon-arrow__square w-8 h-8 rounded-[4px] inline-flex items-center justify-center shrink-0 ${boxStyles}`}
          aria-hidden="true"
        >
          <ArrowUpRight className="btn-icon-arrow__svg w-4 h-4 stroke-[2.2]" />
        </span>
      )}
    </>
  );

  const classes = `group inline-flex items-center justify-between rounded-[6px] transition-colors duration-200 ${padding} ${containerStyles} ${
    disabled ? "opacity-50 pointer-events-none" : ""
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {inner}
    </button>
  );
}
