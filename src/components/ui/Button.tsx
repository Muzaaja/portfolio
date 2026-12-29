"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  showArrow?: boolean;
  active?: boolean;
  className?: string;
  ariaLabel?: string;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "text-[#A7D796] hover:text-[#F2F5F0] font-bold",
  secondary: "text-[#F2F5F0] hover:text-[#A7D796] font-semibold",
  outline: "text-[#67B7C4] hover:text-[#F2F5F0] font-semibold",
  ghost: "text-[#A5B8AE] hover:text-[#F2F5F0] font-medium",
};

/**
 * Frameless Text Button with Underline Glow on Click / Active / Focus.
 */
export function Button({
  children,
  variant = "primary",
  href,
  external,
  onClick,
  type = "button",
  disabled,
  showArrow = false,
  active = false,
  className,
  ariaLabel,
}: ButtonProps) {
  const [clickedGlow, setClickedGlow] = useState(false);

  const triggerGlow = () => {
    setClickedGlow(true);
    window.setTimeout(() => setClickedGlow(false), 750);
  };

  const isGlowing = active || clickedGlow;

  const base = cn(
    "group relative inline-flex min-h-[44px] items-center justify-center gap-2 bg-transparent px-1 py-2 text-sm tracking-wide transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-45 cursor-pointer",
    variantClasses[variant],
    className
  );

  const inner = (
    <>
      <span className="relative inline-flex items-center gap-2 overflow-hidden leading-tight">
        <span className="inline-flex items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>

      {showArrow && (
        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}

      {/* Subtle resting/hover line + intense glowing underline when clicked or active */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-0 bottom-1.5 left-0 h-[2px] origin-left rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isGlowing
            ? "scale-x-100 bg-[#A7D796] opacity-100 underline-glow-bar"
            : "scale-x-0 bg-[#A7D796]/70 opacity-0 group-focus-visible:scale-x-100 group-focus-visible:opacity-100 group-active:scale-x-100 group-active:bg-[#A7D796] group-active:opacity-100 group-active:underline-glow-bar group-hover:scale-x-100 group-hover:opacity-45"
        )}
      />
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={triggerGlow}
          className={base}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        onClick={triggerGlow}
        className={base}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={() => {
        triggerGlow();
        onClick?.();
      }}
      disabled={disabled}
      aria-label={ariaLabel}
      className={base}
    >
      {inner}
    </button>
  );
}
