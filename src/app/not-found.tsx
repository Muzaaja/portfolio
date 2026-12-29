import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#111C16] px-5 text-center text-[#F2F5F0]">
      <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#A7D796] uppercase">
        404 · TRAIL NOT FOUND
      </p>
      <h1 className="mt-3 font-display text-5xl font-extrabold sm:text-6xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#A5B8AE]">
        Sepertinya tautan yang kamu buka sudah berpindah atau belum tersedia.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/" variant="primary" showArrow>
          Kembali ke Beranda
        </Button>
        <Button href="/projects" variant="secondary">
          Lihat Semua Proyek
        </Button>
      </div>
    </div>
  );
}
