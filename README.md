# Daftar Tugas Kuliah

Aplikasi web sederhana untuk mengelola tugas kuliah, dibuat dengan **TypeScript + Vite**.
Tugas Pertemuan 6 - Pengembangan Aplikasi Web.

Penulis: Muhammad Fikri Khairi (NIM 1247050107)

## Fitur
- Menampilkan, menambah, mengedit, dan menghapus tugas
- Status Belum Selesai / Selesai (centang untuk mengubah) dan filter status
- Penanda tenggat (hari ini / terlambat), data tersimpan di browser (localStorage)
- Tampilan responsif (desktop sampai ponsel)
- Penjelasan Git, npm, TypeScript, Vite, env, compiler/transpiler/bundler di bagian bawah halaman

## Menjalankan
```bash
npm install
cp .env.example .env     # lalu isi nama/NIM kamu
npm run dev              # mode pengembangan
npm run typecheck        # periksa tipe TypeScript
npm run build            # hasil di folder dist/
npm run preview          # coba hasil build secara lokal
```

## Struktur
```
src/
  main.ts       logika & tampilan (event, render)
  types.ts      interface, type alias, union type
  storage.ts    fungsi generics <T> untuk localStorage
  utils.ts      fungsi bantu (string, number, boolean)
  config.ts     membaca .env
  style.css     gaya responsif
```

## Contoh TypeScript di kode
| Materi | Lokasi |
|---|---|
| Primitive types | `src/utils.ts`, `src/main.ts` (`string`, `number`, `boolean`) |
| Array | `Tugas[]` di `src/main.ts` |
| Interface | `Tugas`, `AppConfig`, `ImportMetaEnv` |
| Type alias & union | `Status`, `Filter`, `TugasInput` di `src/types.ts` |
| Generics | `loadFromStorage<T>`, `saveToStorage<T>` di `src/storage.ts` |

## Environment variables
`.env` berisi konfigurasi non-rahasia (nama app, versi, nama penulis) dan **tidak diunggah ke GitHub**
(ada di `.gitignore`). `.env.example` adalah contoh yang diunggah. Variabel `VITE_*` akan tertanam
di hasil build dan terlihat publik, jadi jangan simpan password atau API key.

## Deploy ke website pribadi
Jalankan `npm run build`, lalu unggah **isi** folder `dist/` ke hosting/subfolder website pribadi
(mis. `/tugas/`). `vite.config.ts` memakai `base: './'` sehingga path aset tetap benar di subfolder.
Alternatif: GitHub Pages / Netlify / Vercel, lalu tautkan dari website pribadi.
