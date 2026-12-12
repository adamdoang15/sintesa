import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function KesiswaanPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl font-bold text-slate-800">
                Divisi Kesiswaan
              </CardTitle>
              <Badge variant="outline" className="text-blue-700 bg-blue-50/50 border-blue-200">
                Aktif
              </Badge>
            </div>
            <CardDescription className="mt-1">
              Pembinaan karakter, disiplin, kesehatan, dan kegiatan kesiswaan santri/peserta didik.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Fitur Pengajuan
                </span>
                <Badge variant="secondary">Siap</Badge>
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Formulir Pengajuan Dana</h4>
              <p className="text-xs text-slate-500">
                Ajukan anggaran pelatihan, kegiatan ekstrakurikuler, uang saku PD, dan konseling.
              </p>
              <div className="pt-2">
                <Link href="/kesiswaan/pengajuan-dana">
                  <Button size="sm" className="w-full sm:w-auto">
                    Buka Formulir
                  </Button>
                </Link>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-dashed border-slate-200 bg-white space-y-2 flex flex-col justify-center text-center">
              <span className="text-xs font-medium text-slate-400">Modul Tambahan</span>
              <h4 className="text-sm font-semibold text-slate-700">Database Santri & Pelanggaran</h4>
              <p className="text-xs text-slate-400">
                Fitur mendatang untuk buku catatan kedisiplinan dan data pembinaan santri.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
