import type { Metadata } from "next";
import { GalleryPageShell } from "@/components/GalleryPageShell";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected web applications, AI systems, and UI/UX engineering works by Muhammad Zaidan Rahman.",
};

export default function ProjectsGalleryPage() {
  return <GalleryPageShell mode="projects" />;
}
