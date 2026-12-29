import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  tone?: "sage" | "lake" | "pine" | "live";
  className?: string;
}

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  sage: "text-[#A7D796]",
  lake: "text-[#67B7C4]",
  pine: "text-[#A5B8AE]",
  live: "text-[#F2F5F0]",
};

/**
 * Frameless typographic badge — clean editorial metadata without heavy capsule borders.
 */
export function Badge({ children, tone = "sage", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wide",
        tones[tone],
        className
      )}
    >
      {tone === "live" && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A7D796] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A7D796]" />
        </span>
      )}
      {children}
    </span>
  );
}
