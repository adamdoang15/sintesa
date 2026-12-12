import { RekapPengajuan } from "@/components/rekap-pengajuan";

export const metadata = {
  title: "Persetujuan Pengajuan Dana Masuk - Pimpinan (Ketua)",
  description: "Halaman supervisi dan persetujuan pengajuan dana operasional seluruh divisi",
};

export default function PersetujuanPengajuanPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <RekapPengajuan role="ketua" />
    </div>
  );
}
