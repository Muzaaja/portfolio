"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100, tx: -100, ty: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      setLabel(cursorEl?.dataset.cursor || "");
    };

    const onLeave = () => {
      setVisible(false);
      setLabel("");
    };

    const loop = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.2;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.2;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const expanded = Boolean(label);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full transition-[opacity,background-color,border-color,padding] duration-200 will-change-transform ${
        visible ? "opacity-100" : "opacity-0"
      } ${
        expanded
          ? "border border-[#A7D796]/80 bg-[#111C16]/92 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#A7D796] uppercase shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md"
          : "h-3.5 w-3.5 border border-[#A7D796]/80 bg-[#A7D796]/25"
      }`}
    >
      {expanded && <span className="font-mono">{label}</span>}
    </div>
  );
}
