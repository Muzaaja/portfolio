"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useFolderTransition } from "@/components/FolderTransitionProvider";

export interface FrostedFolderProps {
  title: string;
  targetRoute: string;
  previewImages: string[];
}

const FOLDER_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
};

const CARD_POSES = [
  {
    rest: { x: -12, y: 18, rotate: -3, scale: 0.94 },
    hover: { x: -28, y: -46, rotate: -7, scale: 1.04 },
    zIndex: 11,
  },
  {
    rest: { x: 0, y: 6, rotate: 0, scale: 0.98 },
    hover: { x: 0, y: -66, rotate: -1, scale: 1.05 },
    zIndex: 13,
  },
  {
    rest: { x: 12, y: 16, rotate: 3, scale: 0.94 },
    hover: { x: 28, y: -40, rotate: 7, scale: 1.04 },
    zIndex: 12,
  },
];

/**
 * Sculptural 3D Frosted-Glass Folder
 *
 * - Back Plate (z-0): Dark translucent silhouette with protruding TOP-RIGHT tab.
 * - Inner Preview Stack (z-10): 3 real visual thumbnails peeking behind the frosted flap, rising staggered on hover.
 * - Front Frosted Acrylic Flap (z-20): Opposing asymmetric silhouette with protruding TOP-LEFT tab,
 *   real backdrop-blur-[18px], specular rim highlight, 3D rotateX(-12deg) tilt on hover, and a single clean title.
 */
export function FrostedFolder({
  title,
  targetRoute,
  previewImages,
}: FrostedFolderProps) {
  const uid = useId().replace(/:/g, "");
  const frontClipId = `folder-front-clip-${uid}`;
  const folderRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const { triggerFolderTransition, isTransitioning } = useFolderTransition();
  const [isHovered, setIsHovered] = useState(false);

  const cards = previewImages.slice(0, 3);

  const handleOpen = () => {
    if (isTransitioning) return;
    const rect = folderRef.current?.getBoundingClientRect();
    triggerFolderTransition({
      targetRoute,
      originRect: rect
        ? {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
          }
        : {
            left: window.innerWidth / 2 - 200,
            top: window.innerHeight / 2 - 150,
            width: 400,
            height: 300,
          },
      previewImages,
    });
  };

  return (
    <button
      ref={folderRef}
      type="button"
      onClick={handleOpen}
      onMouseEnter={() => {
        setIsHovered(true);
        router.prefetch(targetRoute);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => {
        setIsHovered(true);
        router.prefetch(targetRoute);
      }}
      onBlur={() => setIsHovered(false)}
      aria-label={`Open ${title} gallery`}
      style={{ perspective: "1200px" }}
      className="group relative aspect-[1.28/1] w-full max-w-[420px] cursor-pointer text-left select-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#A7D796]"
    >
      {/* Normalized objectBoundingBox clipPath for Front Frosted Flap (protruding TOP-LEFT tab) */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <clipPath id={frontClipId} clipPathUnits="objectBoundingBox">
            <path d="M 0.06,0 L 0.39,0 C 0.43,0 0.45,0.03 0.47,0.075 C 0.49,0.115 0.51,0.135 0.55,0.135 L 0.94,0.135 C 0.975,0.135 1,0.175 1,0.23 L 1,0.91 C 1,0.96 0.975,1 0.94,1 L 0.06,1 C 0.025,1 0,0.96 0,0.91 L 0,0.095 C 0,0.04 0.025,0 0.06,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* 1. BACK PLATE (z-0): Protruding TOP-RIGHT tab silhouette */}
      <svg
        viewBox="0 0 420 328"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.52)]"
      >
        <defs>
          <linearGradient id={`back-fill-${uid}`} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#23372C" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#16241C" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path
          d="M 24 38 L 224 38 C 240 38 248 28 256 17 C 264 6 272 2 288 2 L 396 2 C 409 2 419 12 419 25 L 419 302 C 419 316 408 327 394 327 L 26 327 C 12 327 1 316 1 302 L 1 61 C 1 48 11 38 24 38 Z"
          fill={`url(#back-fill-${uid})`}
          stroke="rgba(242, 245, 240, 0.15)"
          strokeWidth="1.25"
        />
      </svg>

      {/* 2. INNER PREVIEW CARDS STACK (z-10): 3 real visual thumbnails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-7 top-11 bottom-8 z-10 flex items-end justify-center"
      >
        {cards.map((imgSrc, idx) => {
          const pose = CARD_POSES[idx] ?? CARD_POSES[1];
          return (
            <motion.div
              key={`${title}-card-${idx}`}
              initial={false}
              animate={isHovered ? pose.hover : pose.rest}
              transition={{
                ...FOLDER_SPRING,
                delay: isHovered ? idx * 0.025 : 0,
              }}
              style={{ zIndex: pose.zIndex }}
              className="absolute bottom-3 aspect-[16/10] w-[78%] overflow-hidden rounded-xl border border-[#F2F5F0]/15 bg-[#16231C] shadow-[0_14px_32px_rgba(0,0,0,0.45)] will-change-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </motion.div>
          );
        })}
      </div>

      {/* 3. FRONT FROSTED ACRYLIC FLAP (z-20): Protruding TOP-LEFT tab + 3D rotateX(-12deg) hover tilt */}
      <motion.div
        initial={false}
        animate={{ rotateX: isHovered ? -12 : 0 }}
        transition={FOLDER_SPRING}
        style={{
          transformOrigin: "bottom center",
          transformStyle: "preserve-3d",
        }}
        className="absolute inset-x-0 bottom-0 z-20 h-[79%] will-change-transform"
      >
        {/* Clipped Frosted Acrylic Glass Layer */}
        <div
          style={{ clipPath: `url(#${frontClipId})` }}
          className="relative h-full w-full bg-gradient-to-br from-[#F2F5F0]/[0.14] via-[#9AB8A2]/[0.08] to-[#111C16]/[0.38] backdrop-blur-[18px] transition-colors duration-300"
        >
          {/* Soft internal specular sheen */}
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(160deg, rgba(242,245,240,0.16) 0%, rgba(167,215,150,0.05) 38%, rgba(17,28,22,0.12) 100%)",
            }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Single Clean Bottom-Left Folder Title */}
          <span className="absolute bottom-6 left-7 font-display text-[26px] leading-none font-bold tracking-[-0.02em] text-[#F2F5F0] md:text-[30px]">
            {title}
          </span>
        </div>

        {/* Crisp Vector Rim Highlight Outline (glows softly #A7D796/45 on hover) */}
        <svg
          viewBox="0 0 420 260"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M 25.2 1 L 163.8 1 C 180.6 1 189 8.8 197.4 19.5 C 205.8 29.9 214.2 35.1 231 35.1 L 394.8 35.1 C 409.5 35.1 419 45.5 419 59.8 L 419 236.6 C 419 249.6 409.5 259 394.8 259 L 25.2 259 C 10.5 259 1 249.6 1 236.6 L 1 24.7 C 1 10.4 10.5 1 25.2 1 Z"
            stroke={
              isHovered
                ? "rgba(167, 215, 150, 0.48)"
                : "rgba(242, 245, 240, 0.22)"
            }
            strokeWidth="1.35"
            className="transition-colors duration-300"
          />
        </svg>
      </motion.div>
    </button>
  );
}
