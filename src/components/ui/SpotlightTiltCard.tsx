"use client";

import { useRef, useState, type ReactNode } from "react";
import { isFinePointer, isReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Frameless editorial spotlight + subtle 3D tilt container (max 5.5 deg, desktop fine-pointer only).
 */
export function SpotlightTiltCard({ children, className }: SpotlightTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || isReducedMotion() || !isFinePointer()) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py - 50) / 50) * -4.5;
    const ry = ((px - 50) / 50) * 4.5;
    setSpot({ x: px, y: py, active: true });
    setTilt({ rx, ry });
  };

  const handleLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: spot.active
          ? "transform 110ms linear"
          : "transform 480ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={cn(
        "relative bg-transparent will-change-transform",
        className
      )}
    >
      {/* Subtle Radial Sage Spotlight on Hover */}
      <div
        aria-hidden="true"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(167, 215, 150, 0.08), transparent 72%)`,
          transition: "opacity 280ms ease",
        }}
        className="pointer-events-none absolute -inset-3 z-0 rounded-3xl"
      />
      {children}
    </div>
  );
}
