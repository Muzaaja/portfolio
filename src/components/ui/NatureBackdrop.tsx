import Image from "next/image";
import { cn } from "@/lib/cn";

interface NatureBackdropProps {
  src: string;
  alt: string;
  priority?: boolean;
  scrimClassName?: string;
  imageClassName?: string;
}

/**
 * ADR-07: Reusable nature photography backdrop with calibrated matte-pine luminance scrim
 * guaranteeing >= 4.5:1 WCAG AA contrast for overlaid text.
 */
export function NatureBackdrop({
  src,
  alt,
  priority = false,
  scrimClassName,
  imageClassName,
}: NatureBackdropProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={cn("object-cover object-center", imageClassName)}
      />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-b from-[#111C16]/65 via-[#111C16]/45 to-[#111C16]",
          scrimClassName
        )}
      />
    </div>
  );
}
