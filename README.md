# SINTESA — Sistem Informasi Terpadu LKP Doa Bangsa

Aplikasi web dashboard pengelolaan keuangan dan pengajuan dana divisi LKP Doa Bangsa Cicantayan, dibangun dengan [Next.js](https://nextjs.org) (App Router), React, TypeScript, dan Tailwind CSS.

## Memulai (Development)

Jalankan server development secara lokal (disarankan menggunakan `bun`):

```bash
bun dev
# atau
npm run dev
# atau
yarn dev
# atau
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat hasilnya. Halaman akan diperbarui otomatis saat Anda mengubah kode.

## Perintah yang Tersedia

Berdasarkan `package.json`:

- `bun dev` — Menjalankan server development (`next dev`)
- `bun run build` — Membuat build produksi (`next build --webpack`)
- `bun start` — Menjalankan server hasil build produksi (`next start`)
- `bun run lint` — Memeriksa kode dengan ESLint (`eslint`)

## Struktur Utama

- `app/` — Halaman, layout dashboard (`dashboard-shell.tsx`, `sidebar.tsx`, `header.tsx`), dan rute modul divisi (Ketua, Bendahara, Sekretaris, Kerumahtanggaan, Kesiswaan, Kurikulum, PJ Humas, PJ Sarpras).
- `components/` — Komponen UI bersama (seperti rekap pengajuan dan buku kas umum).

## Referensi Next.js

- [Dokumentasi Next.js](https://nextjs.org/docs) — Pelajari fitur dan API Next.js.
- [Belajar Next.js](https://nextjs.org/learn) — Tutorial interaktif Next.js.
- [Dokumentasi Deployment Next.js](https://nextjs.org/docs/app/building-your-application/deploying) — Panduan deployment aplikasi Next.js (misalnya melalui [Vercel](https://vercel.com/new)).
