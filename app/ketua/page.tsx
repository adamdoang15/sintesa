import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function KetuaPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl font-bold text-slate-800">
                Pimpinan Lembaga (Ketua)
              </CardTitle>
              <Badge variant="outline" className="text-blue-700 bg-blue-50/50 border-blue-200">
                Pimpinan
              </Badge>
            </div>
            <CardDescription className="mt-1">
              Pusat pengawasan operasional, supervisi kebijakan, dan koordinasi antar seluruh divisi.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Divisi
              </span>
              <p className="text-2xl font-bold text-slate-800">7</p>
              <p className="text-xs text-slate-500">Divisi operasional aktif</p>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Alur Persetujuan
              </span>
              <p className="text-2xl font-bold text-blue-700">Terpusat</p>
              <p className="text-xs text-slate-500">Via verifikasi Bendahara</p>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Status Sistem
              </span>
              <p className="text-2xl font-bold text-emerald-600">Online</p>
              <p className="text-xs text-slate-500">Operasional normal</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
