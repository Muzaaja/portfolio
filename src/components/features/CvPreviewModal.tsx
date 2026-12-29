"use client";

import { useState } from "react";
import { ZoomIn, ZoomOut, ExternalLink } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { PROFILE } from "@/data/profile";

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ open, onClose }: CvPreviewModalProps) {
  const [zoom, setZoom] = useState(100);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Interactive CV Previewer"
      subtitle="CV_Muhammad_Zaidan_Rahman · A4 Ready-to-Print"
      maxWidthClass="max-w-5xl"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2E463B] bg-[#111C16] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(70, z - 10))}
              aria-label="Perkecil CV"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1B2C24] text-[#F2F5F0] hover:bg-[#22362C] cursor-pointer"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[52px] text-center font-mono text-xs font-bold text-[#A7D796]">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(130, z + 10))}
              aria-label="Perbesar CV"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1B2C24] text-[#F2F5F0] hover:bg-[#22362C] cursor-pointer"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          <Button href={PROFILE.cvHtmlPath} external variant="primary">
            <ExternalLink className="h-4 w-4" />
            Open Full CV &amp; Save PDF
          </Button>
        </div>

        <div className="h-[64vh] w-full overflow-auto rounded-2xl border border-[#2E463B] bg-[#0B1410] p-3">
          <iframe
            src={PROFILE.cvHtmlPath}
            title="Pratinjau CV Muhammad Zaidan Rahman"
            style={{
              width: `${zoom}%`,
              minWidth: "100%",
              height: "100%",
              minHeight: "680px",
            }}
            className="mx-auto rounded-xl bg-white"
          />
        </div>
      </div>
    </Modal>
  );
}
