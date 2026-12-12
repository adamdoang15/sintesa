"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface ItemKebutuhan {
  id: number;
  uraian: string;
  kodePos: string;
  volume: string;
  hargaSatuan: number;
  jumlah: number;
}

export default function PengajuanDana({ bidang }: { bidang: string }) {
  const [noPengajuan, setNoPengajuan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [bidangPj, setBidangPj] = useState(bidang);
  const [pengaju, setPengaju] = useState("");
  const [jenis, setJenis] = useState("");
  const [kegiatan, setKegiatan] = useState("");
  const [tanggalKegiatan, setTanggalKegiatan] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [items, setItems] = useState<ItemKebutuhan[]>([
    {
      id: 1,
      uraian: "",
      kodePos: "",
      volume: "",
      hargaSatuan: 0,
      jumlah: 0,
    },
  ]);

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        uraian: "",
        kodePos: "",
        volume: "1",
        hargaSatuan: 0,
        jumlah: 0,
      },
    ]);
  };

  const handleRemoveItem = (id: number) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleItemChange = (
    id: number,
    field: keyof Omit<ItemKebutuhan, "id">,
    value: string | number
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;

        const updated = { ...item, [field]: value };
        if (field === "hargaSatuan" || field === "volume") {
          const numericVolume = parseFloat(String(updated.volume)) || 1;
          const numericHarga = Number(updated.hargaSatuan) || 0;
          if (field === "hargaSatuan") {
            updated.jumlah = numericVolume * numericHarga;
          }
        }
        return updated;
      })
    );
  };

  const totalPengajuan = items.reduce(
    (sum, item) => sum + (Number(item.jumlah) || 0),
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    alert("Pengajuan dana berhasil dikirim! (Tersimpan di state lokal)");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <Card className="shadow-xs border-slate-200">
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
                  Lembar Pengajuan Dana
                </CardTitle>
                <Badge variant="outline" className="text-blue-700 bg-blue-50/50 border-blue-200">
                  {bidang}
                </Badge>
              </div>
              <CardDescription className="mt-1">
                Isi rincian pengajuan dana kegiatan atau kebutuhan operasional divisi.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6 space-y-6">
          {/* Metadata Grid */}
          <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  No. Pengajuan
                </label>
                <Input
                  type="text"
                  value={noPengajuan}
                  onChange={(e) => setNoPengajuan(e.target.value)}
                  placeholder="Contoh: BEN-1.01/2026/10-11"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Tanggal Pengajuan
                </label>
                <Input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Bidang / PJ
                </label>
                <Input
                  type="text"
                  value={bidangPj}
                  onChange={(e) => setBidangPj(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Nama Pengaju
                </label>
                <Input
                  type="text"
                  value={pengaju}
                  onChange={(e) => setPengaju(e.target.value)}
                  placeholder="Nama pengaju..."
                  required
                />
              </div>
            </div>

            {/* Jenis Pengajuan */}
            <div className="space-y-2 pt-1 border-t border-slate-200/60">
              <label className="text-xs font-semibold text-slate-700 block">
                Jenis Kebutuhan
              </label>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs sm:text-sm">
                  <input
                    type="radio"
                    name="jenis"
                    value="bulanan"
                    checked={jenis === "bulanan"}
                    onChange={(e) => setJenis(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>Rutin bulanan</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs sm:text-sm">
                  <input
                    type="radio"
                    name="jenis"
                    value="mingguan"
                    checked={jenis === "mingguan"}
                    onChange={(e) => setJenis(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>Rutin mingguan</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs sm:text-sm font-medium text-blue-700">
                  <input
                    type="radio"
                    name="jenis"
                    value="kegiatan"
                    checked={jenis === "kegiatan"}
                    onChange={(e) => setJenis(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>Kegiatan / pembelian</span>
                </label>
              </div>
            </div>

            {/* Kegiatan & Tanggal */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 border-t border-slate-200/60">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Nama Kegiatan / Keperluan
                </label>
                <Input
                  type="text"
                  value={kegiatan}
                  onChange={(e) => setKegiatan(e.target.value)}
                  placeholder="Nama kegiatan atau uraian keperluan..."
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Tanggal Kegiatan
                </label>
                <Input
                  type="date"
                  value={tanggalKegiatan}
                  onChange={(e) => setTanggalKegiatan(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Rincian Kebutuhan Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-800">
                  1. Rincian Kebutuhan Biaya
                </h4>
                <p className="text-xs text-slate-500">
                  Masukkan pos anggaran, volume, dan harga satuan.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddItem}
                className="gap-1.5 text-blue-700 border-blue-200 hover:bg-blue-50"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                <span>Tambah Baris</span>
              </Button>
            </div>

            <div className="rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
              <Table className="min-w-[620px]">
                <TableHeader className="bg-[#133E87]">
                  <TableRow className="border-0 hover:bg-transparent">
                    <TableHead className="w-10 text-center text-white font-semibold">No</TableHead>
                    <TableHead className="text-white font-semibold">Uraian</TableHead>
                    <TableHead className="w-20 text-center text-white font-semibold">Kode Pos</TableHead>
                    <TableHead className="w-24 text-center text-white font-semibold">Volume</TableHead>
                    <TableHead className="w-32 text-right text-white font-semibold">Harga Satuan (Rp)</TableHead>
                    <TableHead className="w-32 text-right text-white font-semibold">Jumlah (Rp)</TableHead>
                    <TableHead className="w-12 text-center text-white font-semibold"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item, idx) => (
                    <TableRow key={item.id} className="hover:bg-slate-50/70">
                      <TableCell className="text-center font-medium text-slate-500">
                        {idx + 1}
                      </TableCell>
                      <TableCell>
                        <Input
                          type="text"
                          value={item.uraian}
                          onChange={(e) => handleItemChange(item.id, "uraian", e.target.value)}
                          placeholder="Uraian kebutuhan..."
                          className="h-8 text-xs sm:text-sm"
                          required
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="text"
                          value={item.kodePos}
                          onChange={(e) => handleItemChange(item.id, "kodePos", e.target.value)}
                          placeholder="Pos"
                          className="h-8 text-center text-xs sm:text-sm"
                          required
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="text"
                          value={item.volume}
                          onChange={(e) => handleItemChange(item.id, "volume", e.target.value)}
                          placeholder="Vol"
                          className="h-8 text-center text-xs sm:text-sm"
                          required
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.hargaSatuan || ""}
                          onChange={(e) => handleItemChange(item.id, "hargaSatuan", Number(e.target.value))}
                          placeholder="0"
                          className="h-8 text-right text-xs sm:text-sm"
                          required
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.jumlah || ""}
                          onChange={(e) => handleItemChange(item.id, "jumlah", Number(e.target.value))}
                          placeholder="0"
                          className="h-8 text-right font-semibold text-slate-800 text-xs sm:text-sm"
                          required
                        />
                      </TableCell>
                      <TableCell className="text-center">
                        {items.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveItem(item.id)}
                            className="h-7 w-7 text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                            title="Hapus baris"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter className="bg-slate-50 font-bold border-t border-slate-200">
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={5} className="text-right text-slate-700">
                      Total Jumlah Pengajuan:
                    </TableCell>
                    <TableCell className="text-right text-blue-900 font-bold text-sm">
                      Rp {totalPengajuan.toLocaleString("id-ID")}
                    </TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>
          </div>

          {/* Keterangan Textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Keterangan / Alasan Kebutuhan
            </label>
            <Textarea
              rows={2}
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Tuliskan keterangan detail atau alasan kebutuhan pengajuan dana..."
              required
            />
          </div>

          <p className="text-[11px] text-slate-500 italic bg-slate-50 p-3 rounded-lg border border-slate-200/80">
            Catatan: Diisi oleh pengaju (Kabid / PJ) sebelum kegiatan, lalu diserahkan kepada Bendahara untuk pemeriksaan dan verifikasi pencairan.
          </p>
        </CardContent>

        <CardFooter className="border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
          {submitted ? (
            <Badge variant="success" className="px-3 py-1.5 gap-1.5 text-xs font-normal">
              <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>Pengajuan dana berhasil dikirim! (Tersimpan di state lokal)</span>
            </Badge>
          ) : (
            <span className="text-xs text-slate-400">
              *Pastikan data rincian kebutuhan sudah terisi dengan lengkap
            </span>
          )}

          <Button
            type="submit"
            className="w-full sm:w-auto min-h-[40px] px-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <span>Kirim Pengajuan</span>
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
