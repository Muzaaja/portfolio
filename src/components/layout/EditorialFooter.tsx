"use client";

import { useState } from "react";
import { ArrowUp, Command } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { PROFILE } from "@/data/profile";
import { usePortfolioUI } from "@/components/providers/PortfolioUIProvider";

export function EditorialFooter() {
  const [legalTab, setLegalTab] = useState<"privacy" | "terms" | null>(null);
  const { setCmdOpen } = usePortfolioUI();

  return (
    <footer className="border-t border-[#2E463B] bg-[#111C16] px-5 pt-16 pb-12 sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="font-display text-5xl font-extrabold tracking-[-0.04em] text-[#F2F5F0] sm:text-7xl">
            {PROFILE.brandMark}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2E463B] bg-[#1B2C24] px-4 py-2 font-mono text-xs font-medium text-[#A5B8AE] transition hover:border-[#A7D796] hover:text-[#F2F5F0] cursor-pointer"
            >
              <Command className="h-3.5 w-3.5 text-[#A7D796]" />
              <span>Press Ctrl+K</span>
            </button>

            <a
              href="#home"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2E463B] bg-[#1B2C24] px-5 py-2 font-mono text-xs font-bold text-[#F2F5F0] transition hover:border-[#A7D796] hover:text-[#A7D796]"
            >
              Back to Top
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#2E463B] pt-6 text-xs text-[#A5B8AE] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalTab("privacy")}
              className="font-medium text-[#A5B8AE] transition hover:text-[#A7D796] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalTab("terms")}
              className="font-medium text-[#A5B8AE] transition hover:text-[#A7D796] cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Working Legal Policy Modal (FR-12 / Audit Fix) */}
      <Modal
        open={legalTab !== null}
        onClose={() => setLegalTab(null)}
        title={legalTab === "privacy" ? "Privacy Policy" : "Terms of Service"}
        subtitle={`Last updated · ${PROFILE.name}`}
        maxWidthClass="max-w-xl"
      >
        {legalTab === "privacy" ? (
          <div className="space-y-3 text-sm leading-relaxed text-[#A5B8AE]">
            <p>
              Data yang Anda kirimkan melalui formulir <strong className="text-[#F2F5F0]">Hubungi Saya</strong> (nama, email, pesan) hanya digunakan untuk membalas pertanyaan proyek, magang, atau kolaborasi Anda.
            </p>
            <p>
              Komentar dan foto profil opsional yang Anda kirim di <strong className="text-[#F2F5F0]">Live Guestbook</strong> ditampilkan secara publik di halaman portofolio. Tidak ada data yang dijual atau dibagikan ke pihak ketiga.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-[#A5B8AE]">
            <p>
              Seluruh studi kasus, rancangan antarmuka, dan kode pada website portofolio ini merupakan karya milik <strong className="text-[#F2F5F0]">{PROFILE.name}</strong> dan tim kolaborator terkait.
            </p>
            <p>
              Pengunjung diharapkan menjaga etika berkomentar pada Live Guestbook. Komentar yang mengandung spam atau konten tidak pantas dapat dihapus oleh pengelola.
            </p>
          </div>
        )}
      </Modal>
    </footer>
  );
}
