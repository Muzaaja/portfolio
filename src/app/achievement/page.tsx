import type { Metadata } from "next";
import { GalleryPageShell } from "@/components/GalleryPageShell";

export const metadata: Metadata = {
  title: "Achievement",
  description:
    "Verified certificates, leadership milestones, and engineering awards of Muhammad Zaidan Rahman.",
};

export default function AchievementGalleryPage() {
  return <GalleryPageShell mode="achievement" />;
}
