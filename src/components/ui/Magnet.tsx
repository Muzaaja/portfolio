"use client";

import { useRef, useState, type ReactNode } from "react";
import { isFinePointer, isReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface MagnetProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Adapted from @react-bits/magnet — active only on fine-pointer desktop devices.
 */
export function Magnet({ children, strength = 0.22, className }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || isReducedMotion() || !isFinePointer()) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)"
            : "transform 110ms linear",
      }}
      className={cn("inline-block will-change-transform", className)}
    >
      {children}
    </div>
  );
}
