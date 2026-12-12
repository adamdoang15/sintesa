"use client";

import { useState } from "react";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell, TableFooter } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface TransaksiKas {
  id: string;
  no: number | null;
  tgl: string;
  noBukti: string;
  uraian: string;
  kodePos: string;
  noPengajuan: string;
  masuk: number | null;
  keluar: number | null;
  saldoTunai: number;
  saldoBank: number;
  isBold?: boolean;
}

const initialData: TransaksiKas[] = [
  {
    id: "TRX-0",
    no: null,
    tgl: "01/10",
    noBukti: "—",
    uraian: "Saldo awal bulan (saldo akhir September)",
    kodePos: "",
    noPengajuan: "",
    masuk: null,
    keluar: null,
    saldoTunai: 2150000,
    saldoBank: 19242999,
    isBold: true,
  },
  {
    id: "TRX-1",
    no: 1,
    tgl: "02/10",
    noBukti: "BKM-10/01",
    uraian: "Pencairan dana FKDB dari Yayasan, ajuan 1 (AJ-10/01: sumber FKDB pengajuan 10-01 s.d. 10-04)",
    kodePos: "—",
    noPengajuan: "—",
    masuk: 56210917,
    keluar: null,
    saldoTunai: 2150000,
    saldoBank: 75453916,
  },
  {
    id: "TRX-2",
    no: 2,
    tgl: "02/10",
    noBukti: "BKK-10/01",
    uraian: "Gaji dan honor pegawai bulan Oktober",
    kodePos: "C.1",
    noPengajuan: "10-01",
    masuk: null,
    keluar: 33844667,
    saldoTunai: 2150000,
    saldoBank: 41609249,
  },
  {
    id: "TRX-3",
    no: 3,
    tgl: "05/10",
    noBukti: "BKK-10/02",
    uraian: "Rutin pekan 1 (transfer ke Kerumahtanggaan): bahan pangan dapur",
    kodePos: "B.1",
    noPengajuan: "10-03",
    masuk: null,
    keluar: 5652500,
    saldoTunai: 2150000,
    saldoBank: 35956749,
  },
  {
    id: "TRX-4",
    no: 4,
    tgl: "05/10",
    noBukti: "BKK-10/02",
    uraian: "Rutin pekan 1 (transfer ke Kerumahtanggaan): laundry",
    kodePos: "B.4",
    noPengajuan: "10-03",
    masuk: null,
    keluar: 646000,
    saldoTunai: 2150000,
    saldoBank: 35310749,
  },
  {
    id: "TRX-5",
    no: 5,
    tgl: "05/10",
    noBukti: "BKK-10/02",
    uraian: "Rutin pekan 1 (transfer ke Kerumahtanggaan): antar-jemput sekolah",
    kodePos: "B.5",
    noPengajuan: "10-03",
    masuk: null,
    keluar: 872500,
    saldoTunai: 2150000,
    saldoBank: 34438249,
  },
  {
    id: "TRX-6",
    no: 6,
    tgl: "05/10",
    noBukti: "BKK-10/03",
    uraian: "Uang saku PD pekan 1 (transfer ke Kesiswaan)",
    kodePos: "B.2",
    noPengajuan: "10-04",
    masuk: null,
    keluar: 2493750,
    saldoTunai: 2150000,
    saldoBank: 31944499,
  },
  {
    id: "TRX-7",
    no: 7,
    tgl: "07/10",
    noBukti: "BKM-10/02",
    uraian: "Penerimaan SPP mandiri Oktober: 1 PD kelas 7",
    kodePos: "—",
    noPengajuan: "—",
    masuk: 5264000,
    keluar: null,
    saldoTunai: 2150000,
    saldoBank: 37208499,
  },
  {
    id: "TRX-8",
    no: 8,
    tgl: "07/10",
    noBukti: "BKK-10/04",
    uraian: "Listrik dan air bulan September",
    kodePos: "C.2",
    noPengajuan: "10-01",
    masuk: null,
    keluar: 3250000,
    saldoTunai: 2150000,
    saldoBank: 33958499,
  },
  {
    id: "TRX-9",
    no: 9,
    tgl: "08/10",
    noBukti: "BKK-10/05",
    uraian: "Perlengkapan gelara baru (kasur, lemari, seragam)",
    kodePos: "A.1",
    noPengajuan: "10-06",
    masuk: null,
    keluar: 9030000,
    saldoTunai: 2150000,
    saldoBank: 24928499,
  },
];

export function BukuKasUmum() {
  const [data, setData] = useState<TransaksiKas[]>(initialData);
  const [showModal, setShowModal] = useState(false);

  // Form input mutasi
  const [formData, setFormData] = useState({
    tgl: "10/10",
    noBukti: "BKK-10/06",
    uraian: "",
    kodePos: "C.4",
    noPengajuan: "10-07",
    tipe: "keluar" as "masuk" | "keluar" | "pb",
    nominal: "",
    akun: "bank" as "bank" | "tunai",
  });

  const formatNumber = (val: number | null | undefined) => {
    if (val === null || val === undefined) return "";
    return new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Hitung total masuk dan keluar
  const totalMasuk = data.reduce((sum, item) => sum + (item.masuk || 0), 0);
  const totalKeluar = data.reduce((sum, item) => sum + (item.keluar || 0), 0);
  const lastItem = data[data.length - 1] || { saldoTunai: 0, saldoBank: 0 };

  const handleAddTransaksi = (e: React.FormEvent) => {
    e.preventDefault();
    const nom = parseInt(formData.nominal.replace(/\D/g, ""), 10) || 0;
    if (nom <= 0) return;

    let nextTunai = lastItem.saldoTunai;
    let nextBank = lastItem.saldoBank;
    let masukVal: number | null = null;
    let keluarVal: number | null = null;

    if (formData.tipe === "masuk") {
      masukVal = nom;
      if (formData.akun === "tunai") nextTunai += nom;
      else nextBank += nom;
    } else if (formData.tipe === "keluar") {
      keluarVal = nom;
      if (formData.akun === "tunai") nextTunai -= nom;
      else nextBank -= nom;
    } else {
      // Pindah buku (tarik dari bank ke tunai)
      nextBank -= nom;
      nextTunai += nom;
    }

    const nextNo = (data.filter((d) => d.no !== null).length) + 1;

    const newItem: TransaksiKas = {
      id: `TRX-${Date.now()}`,
      no: nextNo,
      tgl: formData.tgl,
      noBukti: formData.noBukti,
      uraian: formData.uraian,
      kodePos: formData.kodePos,
      noPengajuan: formData.noPengajuan,
      masuk: masukVal,
      keluar: keluarVal,
      saldoTunai: nextTunai,
      saldoBank: nextBank,
    };

    setData((prev) => [...prev, newItem]);
    setShowModal(false);
    setFormData({
      tgl: "10/10",
      noBukti: `BKK-10/0${nextNo + 1}`,
      uraian: "",
      kodePos: "C.4",
      noPengajuan: "",
      tipe: "keluar",
      nominal: "",
      akun: "bank",
    });
  };

  return (
    <div className="space-y-4">
      {/* Header Dokumen Resmi SOP BEN-1-03 (Bukan halu) */}
      <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              BUKU KAS UMUM
            </h1>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowModal(true)}
            className="text-xs h-8 border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer self-start sm:self-auto"
          >
            + Tambah Transaksi Kas
          </Button>
        </div>
      </div>

      {/* Bagian A. Catatan Transaksi */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
        <div className="px-4 py-3 bg-slate-50/70 border-b border-slate-200">
          <h2 className="text-sm font-bold text-slate-900 tracking-tight">
            A. Catatan Transaksi
          </h2>
        </div>

        <div className="overflow-x-auto">
          <Table className="border-collapse w-full">
            {/* Header Biru Tua Institusional Sesuai SOP */}
            <TableHeader className="bg-[#133E87] text-white">
              <TableRow className="border-b border-blue-900 hover:bg-transparent text-xs">
                <TableHead className="w-10 text-center font-bold text-white whitespace-nowrap">
                  No
                </TableHead>
                <TableHead className="w-16 text-center font-bold text-white whitespace-nowrap">
                  Tgl
                </TableHead>
                <TableHead className="w-24 text-center font-bold text-white whitespace-nowrap">
                  No. Bukti
                </TableHead>
                <TableHead className="min-w-[280px] font-bold text-white text-left">
                  Uraian
                </TableHead>
                <TableHead className="w-16 text-center font-bold text-white whitespace-nowrap">
                  Kode Pos
                </TableHead>
                <TableHead className="w-24 text-center font-bold text-white whitespace-nowrap">
                  No. Pengajuan
                </TableHead>
                <TableHead className="w-28 text-right font-bold text-white whitespace-nowrap">
                  Masuk (Rp)
                </TableHead>
                <TableHead className="w-28 text-right font-bold text-white whitespace-nowrap">
                  Keluar (Rp)
                </TableHead>
                <TableHead className="w-28 text-right font-bold text-white whitespace-nowrap">
                  Saldo Tunai (Rp)
                </TableHead>
                <TableHead className="w-28 text-right font-bold text-white whitespace-nowrap">
                  Saldo Bank (Rp)
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data.map((item) => (
                <TableRow
                  key={item.id}
                  className="hover:bg-blue-50/30 transition-colors border-b border-slate-200 text-xs text-slate-800"
                >
                  {/* No */}
                  <TableCell className="text-center font-medium text-slate-600">
                    {item.no !== null ? item.no : ""}
                  </TableCell>

                  {/* Tgl */}
                  <TableCell className="text-center font-mono whitespace-nowrap text-slate-600">
                    {item.tgl}
                  </TableCell>

                  {/* No. Bukti */}
                  <TableCell className="text-center font-mono whitespace-nowrap font-medium text-blue-900">
                    {item.noBukti}
                  </TableCell>

                  {/* Uraian */}
                  <TableCell className={`text-slate-900 ${item.isBold ? "font-bold text-[#133E87]" : ""}`}>
                    {item.uraian}
                  </TableCell>

                  {/* Kode Pos */}
                  <TableCell className="text-center font-mono text-slate-700 whitespace-nowrap">
                    {item.kodePos}
                  </TableCell>

                  {/* No. Pengajuan */}
                  <TableCell className="text-center font-mono text-slate-700 whitespace-nowrap">
                    {item.noPengajuan}
                  </TableCell>

                  {/* Masuk (Rp) */}
                  <TableCell className="text-right font-medium text-blue-950 tabular-nums whitespace-nowrap">
                    {formatNumber(item.masuk)}
                  </TableCell>

                  {/* Keluar (Rp) */}
                  <TableCell className="text-right font-medium text-slate-900 tabular-nums whitespace-nowrap">
                    {formatNumber(item.keluar)}
                  </TableCell>

                  {/* Saldo Tunai (Rp) */}
                  <TableCell className="text-right font-bold text-blue-900 tabular-nums whitespace-nowrap bg-slate-50/30">
                    {formatNumber(item.saldoTunai)}
                  </TableCell>

                  {/* Saldo Bank (Rp) */}
                  <TableCell className="text-right font-bold text-blue-900 tabular-nums whitespace-nowrap bg-blue-50/20">
                    {formatNumber(item.saldoBank)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

            {/* Footer Total Bulan Ini & Saldo Akhir */}
            <TableFooter className="bg-slate-100 font-bold text-xs text-slate-900 border-t-2 border-slate-300">
              <TableRow>
                <TableCell colSpan={6} className="text-right py-3 uppercase tracking-wider">
                  Jumlah bulan ini / saldo akhir:
                </TableCell>
                <TableCell className="text-right font-bold text-blue-950 tabular-nums whitespace-nowrap">
                  {formatNumber(totalMasuk)}
                </TableCell>
                <TableCell className="text-right font-bold text-slate-900 tabular-nums whitespace-nowrap">
                  {formatNumber(totalKeluar)}
                </TableCell>
                <TableCell className="text-right font-bold text-blue-900 tabular-nums whitespace-nowrap bg-slate-200/50">
                  {formatNumber(lastItem.saldoTunai)}
                </TableCell>
                <TableCell className="text-right font-bold text-blue-900 tabular-nums whitespace-nowrap bg-blue-100/50">
                  {formatNumber(lastItem.saldoBank)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </div>

      {/* Modal Tambah Transaksi (Opsional / Minimal) */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-sm font-bold text-slate-900">
                Tambah Transaksi Kas Baru
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 rounded-md p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddTransaksi} className="p-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">Tipe Transaksi</label>
                  <select
                    value={formData.tipe}
                    onChange={(e) => {
                      const t = e.target.value as "masuk" | "keluar" | "pb";
                      setFormData({
                        ...formData,
                        tipe: t,
                        noBukti: t === "masuk" ? "BKM-10/03" : t === "keluar" ? "BKK-10/06" : "PB-10/01",
                      });
                    }}
                    className="w-full p-2 rounded-md border border-slate-300 bg-white text-xs"
                  >
                    <option value="keluar">Kas Keluar (BKK)</option>
                    <option value="masuk">Kas Masuk (BKM)</option>
                    <option value="pb">Pindah Buku (Tarik Tunai)</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">Tanggal (DD/MM)</label>
                  <Input
                    type="text"
                    value={formData.tgl}
                    onChange={(e) => setFormData({ ...formData, tgl: e.target.value })}
                    className="text-xs h-8"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">No. Bukti</label>
                  <Input
                    type="text"
                    value={formData.noBukti}
                    onChange={(e) => setFormData({ ...formData, noBukti: e.target.value })}
                    className="text-xs h-8 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">Akun Kas</label>
                  <select
                    value={formData.akun}
                    onChange={(e) => setFormData({ ...formData, akun: e.target.value as "bank" | "tunai" })}
                    disabled={formData.tipe === "pb"}
                    className="w-full p-2 rounded-md border border-slate-300 bg-white text-xs disabled:bg-slate-100"
                  >
                    <option value="bank">Rekening Bank</option>
                    <option value="tunai">Kas Tunai</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-700 block mb-1 font-semibold">Uraian</label>
                <Input
                  type="text"
                  value={formData.uraian}
                  onChange={(e) => setFormData({ ...formData, uraian: e.target.value })}
                  placeholder="Keterangan transaksi..."
                  className="text-xs h-8"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">Kode Pos</label>
                  <Input
                    type="text"
                    value={formData.kodePos}
                    onChange={(e) => setFormData({ ...formData, kodePos: e.target.value })}
                    placeholder="Contoh: B.1 / —"
                    className="text-xs h-8 font-mono"
                  />
                </div>

                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">No. Pengajuan</label>
                  <Input
                    type="text"
                    value={formData.noPengajuan}
                    onChange={(e) => setFormData({ ...formData, noPengajuan: e.target.value })}
                    placeholder="Contoh: 10-07 / —"
                    className="text-xs h-8 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 block mb-1 font-semibold">Nominal (Rp)</label>
                <Input
                  type="number"
                  value={formData.nominal}
                  onChange={(e) => setFormData({ ...formData, nominal: e.target.value })}
                  placeholder="Contoh: 1500000"
                  className="text-xs h-8 tabular-nums"
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="text-xs h-8"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="text-xs h-8 bg-[#133E87] hover:bg-[#0f326e] text-white"
                >
                  Simpan
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
