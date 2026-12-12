import { RekapPengajuan } from "@/components/rekap-pengajuan";

export const metadata = {
  title: "Verifikasi Pengajuan Dana Masuk - Bendahara",
  description: "Halaman rekapitulasi dan verifikasi pengajuan dana masuk seluruh divisi",
};

export default function VerifikasiPengajuanPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <RekapPengajuan role="bendahara" />
    </div>
  );
}
