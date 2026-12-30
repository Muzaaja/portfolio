import type { Metadata } from "next";
import { Toaster } from "sonner";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { FolderTransitionProvider } from "@/components/FolderTransitionProvider";
import { ButtonGlowPulse } from "@/components/ui/ButtonGlowPulse";
import { MotionProvider } from "@/context/MotionContext";
import { PaletteToggleButton } from "@/components/PaletteToggleButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://muh-zaidan.vercel.app"),
  title: {
    default: "Muhammad Zaidan Rahman - Portofolio",
    template: "%s | Muhammad Zaidan Rahman - Portofolio",
  },
  description:
    "Interactive portfolio of Muhammad Zaidan Rahman — Software Engineering Student (UPI), Technical Coordinator, Full-Stack Web Developer (Laravel, Next.js, Python AI), and UI/UX Designer.",
  icons: {
    icon: [{ url: "/assets/mascot/toggle/toggle_awake.png", type: "image/png" }],
    shortcut: "/assets/mascot/toggle/toggle_awake.png",
    apple: "/assets/mascot/toggle/toggle_awake.png",
  },
  openGraph: {
    title: "Muhammad Zaidan Rahman - Portofolio",
    description:
      "Explore RUCA, Zenith, SSMM, Wastrakarya, and collaborative web & AI projects in an atmospheric dark-mode nature showcase.",
    url: "https://muh-zaidan.vercel.app",
    siteName: "Muhammad Zaidan Rahman - Portofolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Zaidan Rahman - Portofolio",
      },
    ],
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Zaidan Rahman - Portofolio",
    description:
      "Explore RUCA, Zenith, SSMM, Wastrakarya, and collaborative web & AI projects in an atmospheric dark-mode nature showcase.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#111C16] text-[#F2F5F0] antialiased selection:bg-[#A7D796]/30">
        <MotionProvider>
          <ButtonGlowPulse />
          <SmoothScrollProvider>
            <FolderTransitionProvider>{children}</FolderTransitionProvider>
          </SmoothScrollProvider>
          <PaletteToggleButton />
        </MotionProvider>
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "#1B2C24",
              border: "1px solid #2E463B",
              color: "#F2F5F0",
            },
          }}
        />
      </body>
    </html>
  );
}
