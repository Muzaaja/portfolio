"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Magnet } from "@/components/ui/Magnet";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

/**
 * Clean Frameless Editorial Footer (now that the interactive sticker sandbox lives at #skills).
 */
export function PhysicsStickerFooter() {
  const { profile } = PORTFOLIO_DATA;
  const { scrollTo } = useSmoothScroll();
  const [legalTab, setLegalTab] = useState<"privacy" | "terms" | null>(null);

  return (
    <footer className="bg-topo-pattern relative w-full bg-[#111C16] px-5 pt-14 pb-10 sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#A7D796] uppercase">
              CRAFTED IN BANDUNG · MATTE EVERGREEN EDITION
            </p>
            <div className="mt-2 font-display text-5xl font-extrabold tracking-[-0.04em] text-[#F2F5F0] sm:text-7xl">
              {profile.brandMark}
            </div>
          </div>

          <Magnet strength={0.28}>
            <button
              type="button"
              onClick={() => scrollTo("#home")}
              aria-label="Kembali ke atas halaman"
              className="group relative inline-flex min-h-[44px] items-center gap-2 bg-transparent px-1 py-2 font-mono text-xs font-bold text-[#F2F5F0] transition hover:text-[#A7D796] cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-4 w-4 text-[#A7D796]" />
              <span className="pointer-events-none absolute right-0 bottom-1 left-0 h-[2px] origin-left scale-x-0 bg-[#A7D796] transition-transform duration-300 group-hover:scale-x-100 group-active:scale-x-100 group-active:underline-glow-bar" />
            </button>
          </Magnet>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#2E463B] pt-6 text-xs text-[#A5B8AE] sm:flex-row sm:items-center">
          <p>© 2026 {profile.name}. Crafted in Matte Evergreen Dark Mode.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalTab("privacy")}
              className="group relative py-1 font-medium text-[#A5B8AE] transition hover:text-[#A7D796] cursor-pointer"
            >
              <span>Privacy Policy</span>
              <span className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-[#A7D796] transition-transform duration-300 group-active:scale-x-100 group-active:underline-glow-bar" />
            </button>
            <button
              type="button"
              onClick={() => setLegalTab("terms")}
              className="group relative py-1 font-medium text-[#A5B8AE] transition hover:text-[#A7D796] cursor-pointer"
            >
              <span>Terms of Service</span>
              <span className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-[#A7D796] transition-transform duration-300 group-active:scale-x-100 group-active:underline-glow-bar" />
            </button>
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      <Modal
        open={legalTab !== null}
        onClose={() => setLegalTab(null)}
        title={legalTab === "privacy" ? "Privacy Policy" : "Terms of Service"}
        subtitle={`Last updated · ${profile.name}`}
        maxWidthClass="max-w-xl"
      >
        {legalTab === "privacy" ? (
          <div className="space-y-3 text-sm leading-relaxed text-[#A5B8AE]">
            <p>
              Data yang Anda kirimkan melalui formulir{" "}
              <strong className="text-[#F2F5F0]">Hubungi Saya</strong> (nama, email, pesan)
              hanya digunakan untuk membalas pertanyaan proyek, magang, atau kolaborasi Anda.
            </p>
            <p>
              Komentar dan foto profil opsional di{" "}
              <strong className="text-[#F2F5F0]">Public Guestbook</strong> ditampilkan secara
              publik di halaman portofolio. Tidak ada data yang dijual ke pihak ketiga.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-[#A5B8AE]">
            <p>
              Seluruh studi kasus, rancangan antarmuka, dan kode pada website portofolio ini
              merupakan karya milik{" "}
              <strong className="text-[#F2F5F0]">{profile.name}</strong> dan tim kolaborator
              terkait.
            </p>
            <p>
              Pengunjung diharapkan menjaga etika berkomentar pada Public Guestbook.
            </p>
          </div>
        )}
      </Modal>
    </footer>
  );
}
