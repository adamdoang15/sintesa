"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type RoleType = "bendahara" | "ketua";

export type StatusPengajuan =
  | "Menunggu Verifikasi"
  | "Disetujui Ketua"
  | "Sudah Dicairkan"
  | "Ditolak";

export interface ItemPengajuan {
  id: string;
  noPengajuan: string;
  tanggalMasuk: string;
  divisi: string;
  pengaju: string;
  uraian: string;
  kodePos: string;
  jumlahDiajukan: number;
  sumberFKDB: number;
  sumberMandiri: number;
  sisaAnggaran: number;
  isCukup: boolean;
  bilaTidakCukup: string;
  parafKepala: boolean;
  nominalDicairkan: number;
  noBkk: string;
  lpjLengkap: string;
  sisaKembali: number;
  status: StatusPengajuan;
}

const initialData: ItemPengajuan[] = [
  {
    id: "REQ-01",
    noPengajuan: "10-01",
    tanggalMasuk: "01/10",
    divisi: "Sekretaris",
    pengaju: "Fajar Pratama",
    uraian: "Gaji dan honor pegawai",
    kodePos: "C.1",
    jumlahDiajukan: 33844667,
    sumberFKDB: 32196167,
    sumberMandiri: 1648500,
    sisaAnggaran: 0,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: true,
    nominalDicairkan: 33844667,
    noBkk: "BKK-10/01",
    lpjLengkap: "02/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-02",
    noPengajuan: "10-01",
    tanggalMasuk: "01/10",
    divisi: "Sekretaris",
    pengaju: "Fajar Pratama",
    uraian: "Listrik, air, Internet",
    kodePos: "C.2",
    jumlahDiajukan: 4400000,
    sumberFKDB: 4400000,
    sumberMandiri: 0,
    sisaAnggaran: 3508000,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: true,
    nominalDicairkan: 4400000,
    noBkk: "BKK-10/04, BKK-10/12",
    lpjLengkap: "14/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-03",
    noPengajuan: "10-02",
    tanggalMasuk: "01/10",
    divisi: "Kurikulum",
    pengaju: "Dra. Siti Rahmah",
    uraian: "Honor pengajar",
    kodePos: "B.6",
    jumlahDiajukan: 12600000,
    sumberFKDB: 11484500,
    sumberMandiri: 1115500,
    sisaAnggaran: 5827000,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: true,
    nominalDicairkan: 12600000,
    noBkk: "BKK-10/06",
    lpjLengkap: "10/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-04",
    noPengajuan: "10-03",
    tanggalMasuk: "01/10",
    divisi: "Kerumahtanggaan",
    pengaju: "Ustadz Mansyur",
    uraian: "Bahan pangan dapur santri",
    kodePos: "B.1",
    jumlahDiajukan: 5652500,
    sumberFKDB: 4755000,
    sumberMandiri: 897500,
    sisaAnggaran: 16474500,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: true,
    nominalDicairkan: 5652500,
    noBkk: "BKK-10/02",
    lpjLengkap: "11/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-05",
    noPengajuan: "10-03",
    tanggalMasuk: "01/10",
    divisi: "Kerumahtanggaan",
    pengaju: "Ustadz Mansyur",
    uraian: "Laundry & kebersihan asrama",
    kodePos: "B.4",
    jumlahDiajukan: 646000,
    sumberFKDB: 543500,
    sumberMandiri: 102500,
    sisaAnggaran: 1938000,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: true,
    nominalDicairkan: 646000,
    noBkk: "BKK-10/02",
    lpjLengkap: "05/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-06",
    noPengajuan: "10-03",
    tanggalMasuk: "01/10",
    divisi: "Kerumahtanggaan",
    pengaju: "Ustadz Mansyur",
    uraian: "Antar-jemput sekolah santri",
    kodePos: "B.5",
    jumlahDiajukan: 872500,
    sumberFKDB: 734000,
    sumberMandiri: 138500,
    sisaAnggaran: 3197500,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: true,
    nominalDicairkan: 872500,
    noBkk: "BKK-10/02",
    lpjLengkap: "05/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-07",
    noPengajuan: "10-04",
    tanggalMasuk: "01/10",
    divisi: "Kesiswaan",
    pengaju: "Ahmad Fauzi, S.Pd",
    uraian: "Uang saku Peserta Didik (PD)",
    kodePos: "B.2",
    jumlahDiajukan: 2493750,
    sumberFKDB: 2097750,
    sumberMandiri: 396000,
    sisaAnggaran: 7481250,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: true,
    nominalDicairkan: 2493750,
    noBkk: "BKK-10/03",
    lpjLengkap: "05/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-08",
    noPengajuan: "10-05",
    tanggalMasuk: "05/10",
    divisi: "Kerumahtanggaan",
    pengaju: "Ustadz Mansyur",
    uraian: "Obat, vitamin, periksa dokter santri",
    kodePos: "B.3",
    jumlahDiajukan: 1520000,
    sumberFKDB: 1279000,
    sumberMandiri: 241000,
    sisaAnggaran: -370000,
    isCukup: false,
    bilaTidakCukup: "Saldo awal",
    parafKepala: true,
    nominalDicairkan: 1520000,
    noBkk: "BKK-10/09",
    lpjLengkap: "31/10",
    sisaKembali: 0,
    status: "Sudah Dicairkan",
  },
  {
    id: "REQ-09",
    noPengajuan: "10-06",
    tanggalMasuk: "12/10",
    divisi: "PJ Sarpras",
    pengaju: "Bambang Irawan",
    uraian: "Perawatan AC & filter air sumur",
    kodePos: "D.1",
    jumlahDiajukan: 1850000,
    sumberFKDB: 1850000,
    sumberMandiri: 0,
    sisaAnggaran: 2400000,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: false,
    nominalDicairkan: 0,
    noBkk: "-",
    lpjLengkap: "Belum",
    sisaKembali: 0,
    status: "Menunggu Verifikasi",
  },
  {
    id: "REQ-10",
    noPengajuan: "10-07",
    tanggalMasuk: "14/10",
    divisi: "PJ Humas",
    pengaju: "Nurul Hidayati, S.I.Kom",
    uraian: "Brosur pendaftaran PPDB santri baru",
    kodePos: "E.2",
    jumlahDiajukan: 1200000,
    sumberFKDB: 1200000,
    sumberMandiri: 0,
    sisaAnggaran: 1500000,
    isCukup: true,
    bilaTidakCukup: "-",
    parafKepala: false,
    nominalDicairkan: 0,
    noBkk: "-",
    lpjLengkap: "Belum",
    sisaKembali: 0,
    status: "Menunggu Verifikasi",
  },
];

interface RekapPengajuanProps {
  role: RoleType;
}

export function RekapPengajuan({ role }: RekapPengajuanProps) {
  const [data, setData] = useState<ItemPengajuan[]>(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("Semua");
  const [selectedDetail, setSelectedDetail] = useState<ItemPengajuan | null>(null);

  // Status Action Handlers
  const handleToggleParaf = (id: string) => {
    setData((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextParaf = !item.parafKepala;
          return {
            ...item,
            parafKepala: nextParaf,
            status: nextParaf ? "Disetujui Ketua" : "Menunggu Verifikasi",
          };
        }
        return item;
      })
    );
  };

  const handleCairkanDana = (id: string) => {
    setData((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            status: "Sudah Dicairkan",
            nominalDicairkan: item.jumlahDiajukan,
            noBkk: item.noBkk === "-" ? `BKK-10/${Math.floor(Math.random() * 80 + 10)}` : item.noBkk,
          };
        }
        return item;
      })
    );
  };

  const handleTolak = (id: string) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            status: "Ditolak",
            parafKepala: false,
          }
          : item
      )
    );
  };

  // Filter & Search Logic
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchSearch =
        item.uraian.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.noPengajuan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.divisi.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.kodePos.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.pengaju.toLowerCase().includes(searchTerm.toLowerCase());

      const matchStatus =
        statusFilter === "Semua" ? true : item.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [data, searchTerm, statusFilter]);

  // Metric Computations
  const totalPengajuan = data.length;
  const totalDiajukan = data.reduce((sum, item) => sum + item.jumlahDiajukan, 0);
  const totalDicairkan = data.reduce((sum, item) => sum + item.nominalDicairkan, 0);
  const countBelumParaf = data.filter((i) => !i.parafKepala).length;

  const formatRupiah = (val: number) => {
    if (val === 0) return "-";
    return new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {role === "bendahara"
              ? "Verifikasi Pengajuan Dana Masuk"
              : "Persetujuan Pengajuan Dana (Paraf Kepala)"}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {role === "bendahara"
              ? "Rekapitulasi berkas masuk, verifikasi kode pos RKA, periksa kecukupan kas, dan validasi BKK pencairan."
              : "Supervisi kewenangan otorisasi, persetujuan paraf pimpinan lembaga, dan kontrol batas anggaran."}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Badge variant="outline" className="text-xs py-1 px-3 bg-white border-slate-300 shadow-2xs">
            Role Aktif: <strong className="ml-1 text-slate-900 capitalize">{role}</strong>
          </Badge>
        </div>
      </div>

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200 shadow-2xs bg-white">
          <CardHeader className="p-4 pb-2">
            <CardDescription className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Total Pos Diajukan
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-slate-900 tabular-nums">
              {totalPengajuan} <span className="text-sm font-normal text-slate-500">item</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-slate-500">
            Rekap pengajuan bulan berjalan
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-2xs bg-white">
          <CardHeader className="p-4 pb-2">
            <CardDescription className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Total Nominal Diajukan
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-[#133E87] tabular-nums">
              Rp {formatRupiah(totalDiajukan)}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-slate-500">
            Akumulasi pos anggaran diajukan
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-2xs bg-white border-l-4 border-l-amber-500">
          <CardHeader className="p-4 pb-2">
            <CardDescription className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Menunggu Verifikasi
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-amber-600 tabular-nums">
              {countBelumParaf} <span className="text-sm font-normal text-slate-500">item</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-amber-700">
            Perlu paraf persetujuan kepala
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-2xs bg-white border-l-4 border-l-emerald-600">
          <CardHeader className="p-4 pb-2">
            <CardDescription className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Total Telah Dicairkan
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-600 tabular-nums">
              Rp {formatRupiah(totalDicairkan)}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 text-xs text-emerald-700">
            Realisasi kas keluar (BKK)
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="border-slate-200 shadow-2xs bg-white">
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Input
                type="text"
                placeholder="Cari No. Pengajuan, uraian, kode pos, divisi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs sm:text-sm pl-9 bg-slate-50/50 border-slate-200"
              />
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                />
              </svg>
            </div>

            {/* Filter Status Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-slate-500 font-medium mr-1">Status:</span>
              {(["Semua", "Menunggu Verifikasi", "Disetujui Ketua", "Sudah Dicairkan", "Ditolak"] as const).map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-2.5 py-1 text-xs rounded-full border transition-colors cursor-pointer ${statusFilter === status
                      ? "bg-[#133E87] text-white border-[#133E87] font-medium shadow-2xs"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table Data View (SOP BEN-1-02 Ledger Format) */}
      <Card className="border-slate-200 shadow-2xs overflow-hidden bg-white">
        <CardHeader className="p-4 border-b border-slate-200 flex flex-row items-center justify-between bg-slate-50/70">
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              A. Daftar Pengajuan Bulan Ini
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Format lembar kendali verifikasi, alokasi kode pos, kecukupan dana, dan realisasi BKK
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono bg-white px-2.5 py-1 rounded border border-slate-200 shadow-2xs">
            {filteredData.length} baris data
          </span>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="border-collapse">
              {/* Deep Navy Institutional Header (Matching Lampiran) */}
              <TableHeader className="bg-[#133E87] text-white">
                <TableRow className="border-b border-blue-900 hover:bg-transparent">
                  <TableHead className="w-10 text-center text-xs font-bold text-white whitespace-nowrap">
                    No
                  </TableHead>
                  <TableHead className="text-xs font-bold text-white whitespace-nowrap">
                    No. Pengajuan
                  </TableHead>
                  <TableHead className="text-xs font-bold text-white whitespace-nowrap">
                    Tgl Masuk
                  </TableHead>
                  <TableHead className="text-xs font-bold text-white whitespace-nowrap">
                    Bidang / PJ
                  </TableHead>
                  <TableHead className="text-xs font-bold text-white min-w-[220px]">
                    Uraian
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap">
                    Kode Pos
                  </TableHead>
                  <TableHead className="text-right text-xs font-bold text-white whitespace-nowrap">
                    Jumlah Diajukan (Rp)
                  </TableHead>
                  <TableHead className="text-right text-xs font-bold text-white whitespace-nowrap">
                    Sumber FKDB*** (Rp)
                  </TableHead>
                  <TableHead className="text-right text-xs font-bold text-white whitespace-nowrap">
                    Sumber Mandiri*** (Rp)
                  </TableHead>
                  <TableHead className="text-right text-xs font-bold text-white whitespace-nowrap">
                    Sisa Anggaran s.d. Bulan Ini* (Rp)
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap">
                    Cukup?
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap">
                    Bila Tidak Cukup**
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap">
                    Paraf Kepala (Setuju)****
                  </TableHead>
                  <TableHead className="text-right text-xs font-bold text-white whitespace-nowrap">
                    Dicairkan (Rp)
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap">
                    No. BKK
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap">
                    LPJ Lengkap
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap">
                    Sisa Kembali (Rp)
                  </TableHead>
                  <TableHead className="text-center text-xs font-bold text-white whitespace-nowrap min-w-[120px]">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={18} className="text-center py-12 text-slate-500 text-sm">
                      Tidak ada pengajuan yang sesuai dengan kriteria pencarian / filter.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredData.map((item, index) => (
                    <TableRow
                      key={item.id}
                      className="hover:bg-blue-50/30 transition-colors border-b border-slate-200 text-xs text-slate-800"
                    >
                      {/* No */}
                      <TableCell className="text-center font-medium text-slate-600">
                        {index + 1}
                      </TableCell>

                      {/* No. Pengajuan */}
                      <TableCell className="font-semibold text-blue-900 whitespace-nowrap">
                        {item.noPengajuan}
                      </TableCell>

                      {/* Tgl Masuk */}
                      <TableCell className="text-slate-600 whitespace-nowrap text-center">
                        {item.tanggalMasuk}
                      </TableCell>

                      {/* Bidang / PJ */}
                      <TableCell className="whitespace-nowrap font-medium text-slate-900">
                        {item.divisi}
                      </TableCell>

                      {/* Uraian */}
                      <TableCell className="font-medium text-slate-900">
                        <div>{item.uraian}</div>
                        <div className="text-[10px] text-slate-400 font-normal">Pemohon: {item.pengaju}</div>
                      </TableCell>

                      {/* Kode Pos */}
                      <TableCell className="text-center font-mono font-semibold text-blue-800 whitespace-nowrap">
                        {item.kodePos}
                      </TableCell>

                      {/* Jumlah Diajukan (Rp) */}
                      <TableCell className="text-right font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatRupiah(item.jumlahDiajukan)}
                      </TableCell>

                      {/* Sumber FKDB (Rp) */}
                      <TableCell className="text-right text-slate-700 tabular-nums whitespace-nowrap">
                        {formatRupiah(item.sumberFKDB)}
                      </TableCell>

                      {/* Sumber Mandiri (Rp) */}
                      <TableCell className="text-right text-slate-700 tabular-nums whitespace-nowrap">
                        {formatRupiah(item.sumberMandiri)}
                      </TableCell>

                      {/* Sisa Anggaran */}
                      <TableCell
                        className={`text-right tabular-nums whitespace-nowrap font-medium ${item.sisaAnggaran < 0
                          ? "text-rose-600 font-bold"
                          : item.sisaAnggaran === 0
                            ? "text-slate-500"
                            : "text-slate-800"
                          }`}
                      >
                        {item.sisaAnggaran < 0
                          ? `-${formatRupiah(Math.abs(item.sisaAnggaran))}`
                          : formatRupiah(item.sisaAnggaran)}
                      </TableCell>

                      {/* Cukup? (Highlighted red if Tidak) */}
                      <TableCell className="text-center whitespace-nowrap font-bold">
                        {item.isCukup ? (
                          <span className="text-emerald-700 font-semibold">Ya</span>
                        ) : (
                          <span className="text-rose-600 font-bold px-1.5 py-0.5 rounded bg-rose-50 border border-rose-200">
                            Tidak
                          </span>
                        )}
                      </TableCell>

                      {/* Bila Tidak Cukup */}
                      <TableCell
                        className={`text-center whitespace-nowrap text-[11px] ${!item.isCukup ? "font-semibold text-blue-800" : "text-slate-400"
                          }`}
                      >
                        {item.bilaTidakCukup}
                      </TableCell>

                      {/* Paraf Kepala (Setuju) */}
                      <TableCell className="text-center whitespace-nowrap">
                        {item.parafKepala ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-xs">
                            <span>✓</span>
                            <span className="text-[11px]">Setuju</span>
                          </span>
                        ) : (
                          <span className="text-amber-600 font-medium text-[11px] italic">
                            Belum
                          </span>
                        )}
                      </TableCell>

                      {/* Dicairkan (Rp) */}
                      <TableCell className="text-right font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                        {formatRupiah(item.nominalDicairkan)}
                      </TableCell>

                      {/* No. BKK */}
                      <TableCell className="text-center font-mono text-[11px] text-slate-700 whitespace-nowrap">
                        {item.noBkk}
                      </TableCell>

                      {/* LPJ Lengkap */}
                      <TableCell className="text-center text-[11px] text-slate-700 whitespace-nowrap">
                        {item.lpjLengkap !== "Belum" ? (
                          <span className="inline-flex items-center gap-1 text-slate-700 font-mono">
                            <span>□</span> {item.lpjLengkap}
                          </span>
                        ) : (
                          <span className="text-amber-600">Belum</span>
                        )}
                      </TableCell>

                      {/* Sisa Kembali (Rp) */}
                      <TableCell className="text-center text-slate-400 whitespace-nowrap">
                        {item.sisaKembali > 0 ? formatRupiah(item.sisaKembali) : "—"}
                      </TableCell>

                      {/* Aksi Controls */}
                      <TableCell className="text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1.5">
                          {/* Ketua Quick Action: Toggle Paraf / Setujui */}
                          {role === "ketua" && (
                            <Button
                              size="sm"
                              variant={item.parafKepala ? "outline" : "default"}
                              className={`h-7 text-xs px-2.5 ${item.parafKepala
                                ? "border-slate-300 text-slate-700 hover:bg-slate-50"
                                : "bg-emerald-600 hover:bg-emerald-700 text-white"
                                }`}
                              onClick={() => handleToggleParaf(item.id)}
                            >
                              {item.parafKepala ? "Batal" : "Paraf (Setujui)"}
                            </Button>
                          )}

                          {/* Bendahara Quick Action: Cairkan Kas BKK */}
                          {role === "bendahara" && (
                            <>
                              {item.nominalDicairkan === 0 && item.parafKepala && (
                                <Button
                                  size="sm"
                                  className="h-7 text-xs px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white"
                                  onClick={() => handleCairkanDana(item.id)}
                                >
                                  Cairkan
                                </Button>
                              )}
                              {item.nominalDicairkan > 0 && (
                                <span className="text-[11px] font-semibold text-emerald-700">
                                  ✓ Cair
                                </span>
                              )}
                              {!item.parafKepala && item.status !== "Ditolak" && (
                                <span className="text-[11px] text-slate-400 italic">
                                  Tunggu Paraf
                                </span>
                              )}
                            </>
                          )}

                          {/* Detail Modal Button */}
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs px-2 text-slate-600 hover:text-slate-900 border-slate-200"
                            onClick={() => setSelectedDetail(item)}
                          >
                            Rincian
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Modal Detail / Lembar Kendali Rincian */}
      {selectedDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-[10px] font-bold text-[#133E87] tracking-wider uppercase">
                  Kendali Verifikasi SOP BEN-1-02
                </span>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mt-0.5">
                  <span>No. Pengajuan: {selectedDetail.noPengajuan}</span>
                  <span className="text-xs font-normal text-slate-500 font-mono">
                    (Pos {selectedDetail.kodePos})
                  </span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                className="text-slate-400 hover:text-slate-600 rounded-md p-1 cursor-pointer"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-slate-500 text-xs block">Tanggal Masuk:</span>
                  <span className="font-semibold text-slate-900">{selectedDetail.tanggalMasuk}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-xs block">Bidang / Divisi Pemohon:</span>
                  <span className="font-semibold text-slate-900">{selectedDetail.divisi}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-xs block">Penanggung Jawab:</span>
                  <span className="font-medium text-slate-800">{selectedDetail.pengaju}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-xs block">Paraf Kepala (Ketua):</span>
                  <span
                    className={`font-semibold ${selectedDetail.parafKepala ? "text-emerald-700" : "text-amber-600"
                      }`}
                  >
                    {selectedDetail.parafKepala ? "✓ Disetujui / Terparaf" : "Belum Diparaf"}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-slate-500 text-xs block mb-1">Uraian Kebutuhan:</span>
                <p className="font-semibold text-slate-900 text-sm p-2.5 rounded-md bg-slate-50 border border-slate-200">
                  {selectedDetail.uraian}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-500 block">Sumber FKDB:</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    Rp {formatRupiah(selectedDetail.sumberFKDB)}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-500 block">Sumber Mandiri:</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {selectedDetail.sumberMandiri > 0
                      ? `Rp ${formatRupiah(selectedDetail.sumberMandiri)}`
                      : "—"}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-500 block">Sisa Anggaran s.d Bulan Ini:</span>
                  <span
                    className={`font-semibold tabular-nums ${selectedDetail.sisaAnggaran < 0 ? "text-rose-600" : "text-slate-900"
                      }`}
                  >
                    {selectedDetail.sisaAnggaran < 0
                      ? `-${formatRupiah(Math.abs(selectedDetail.sisaAnggaran))}`
                      : formatRupiah(selectedDetail.sisaAnggaran)}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-500 block">Kecukupan Anggaran:</span>
                  <span
                    className={`font-bold ${selectedDetail.isCukup ? "text-emerald-700" : "text-rose-600"
                      }`}
                  >
                    {selectedDetail.isCukup
                      ? "Cukup"
                      : `Tidak Cukup (${selectedDetail.bilaTidakCukup})`}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-md bg-blue-50/80 border border-blue-100 flex items-center justify-between">
                <div>
                  <span className="text-blue-900 font-medium text-xs block">
                    Jumlah Diajukan (Pos {selectedDetail.kodePos}):
                  </span>
                  <span className="text-blue-900 font-bold text-lg tabular-nums">
                    Rp {formatRupiah(selectedDetail.jumlahDiajukan)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block">Realisasi BKK:</span>
                  <span className="text-xs font-mono font-semibold text-slate-800">
                    {selectedDetail.noBkk}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {role === "ketua" && (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700 text-xs"
                    onClick={() => {
                      handleToggleParaf(selectedDetail.id);
                      setSelectedDetail(null);
                    }}
                  >
                    {selectedDetail.parafKepala ? "Batalkan Paraf" : "Beri Paraf Setuju"}
                  </Button>
                )}
                {role === "bendahara" && selectedDetail.nominalDicairkan === 0 && (
                  <Button
                    size="sm"
                    className="bg-emerald-600 hover:bg-emerald-700 text-xs"
                    onClick={() => {
                      handleCairkanDana(selectedDetail.id);
                      setSelectedDetail(null);
                    }}
                  >
                    Cairkan Kas (Terbitkan BKK)
                  </Button>
                )}
                {selectedDetail.status !== "Ditolak" && (
                  <Button
                    size="sm"
                    variant="destructive"
                    className="text-xs"
                    onClick={() => {
                      handleTolak(selectedDetail.id);
                      setSelectedDetail(null);
                    }}
                  >
                    Tolak
                  </Button>
                )}
              </div>
              <Button
                size="sm"
                variant="outline"
                className="text-xs"
                onClick={() => setSelectedDetail(null)}
              >
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
