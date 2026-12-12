import { BukuKasUmum } from "@/components/buku-kas-umum";

export const metadata = {
  title: "Buku Kas Umum (BEN-1-03) - Bendahara",
  description: "Buku Kas Umum mutasi kas harian, pemisahan kas tunai dan rekening bank",
};

export default function BukuKasUmumPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <BukuKasUmum />
    </div>
  );
}
