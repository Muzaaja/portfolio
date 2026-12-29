"use client";

import { useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { MOTION_TRANSITION } from "@/lib/motion";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

/**
 * Adapted from @motion-primitives/morphing-dialog with Lenis scroll-lock & Option B styling.
 */
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-3xl",
  children,
}: ModalProps) {
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, stop, start]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08100C]/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={MOTION_TRANSITION}
            className={`relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[24px] border border-[#2E463B] bg-[#14211A] shadow-2xl ${maxWidthClass}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#2E463B] px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F2F5F0]">
                  {title}
                </h3>
                {subtitle && (
                  <p className="font-mono text-xs text-[#A5B8AE]">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7D796] text-[#0F1A14] transition hover:bg-[#8EC67B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A7D796] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
