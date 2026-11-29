# Daftar Tugas Kuliah

Aplikasi web simpel buat nyatet dan ngatur tugas kuliah, dibuat pakai **TypeScript + Vite**.
Ini tugas Pertemuan 6 mata kuliah Pengembangan Aplikasi Web.

- **Nama:** Muhammad Fikri Khairi
- **NIM:** 1247050107
- **Website pribadi (demo):** https://fikrikhairitugas6.vercel.app/
- **Repository:** https://github.com/fikrikhairi1205/FikriKhairi_Tugas6

---

## Apa aja yang bisa dilakuin

- Lihat daftar tugas kuliah
- Tambah tugas baru (judul, mata kuliah, tenggat)
- Edit dan hapus tugas
- Ganti status tugas **Belum Selesai** / **Selesai** (tinggal centang)
- Filter tugas: Semua, Belum selesai, Selesai
- Penanda tenggat, misalnya "Besok" atau "Terlambat 2 hari"
- Tampilan responsif, enak dibuka di HP maupun laptop
- Data tersimpan di browser (localStorage), jadi nggak hilang pas di-refresh

---

## Teknologi yang dipakai

| Alat | Fungsinya |
|---|---|
| TypeScript | JavaScript yang ada tipenya, jadi salah tipe ketahuan sebelum aplikasi jalan |
| Vite | Dev server cepat dan tools buat build |
| npm | Ngurus paket / library |
| Git + GitHub | Nyimpen riwayat kode dan kolaborasi |

---

## Isi folder

```
Fikri_Tugas6/
├── src/
│   ├── main.ts          # logika utama: tambah, edit, hapus, render
│   ├── types.ts         # interface, type alias, union type
│   ├── storage.ts       # fungsi generics <T> buat localStorage
│   ├── utils.ts         # fungsi bantu (format tanggal, hitung sisa hari, dll)
│   ├── config.ts        # baca konfigurasi dari .env
│   ├── vite-env.d.ts    # tipe buat variabel .env
│   └── style.css        # styling + responsif
├── docs/
│   └── screenshots/     # bukti Git: branch, conflict, merge, PR
├── index.html           # halaman utama + penjelasan teknologi
├── package.json         # daftar dependencies dan npm scripts
├── package-lock.json    # kunci versi paket yang terpasang
├── tsconfig.json        # pengaturan TypeScript
├── vite.config.ts       # pengaturan Vite
├── .env.example         # contoh isi .env (aman di-upload)
├── .gitignore           # file yang nggak boleh ikut ke GitHub
├── PANDUAN-GIT.md       # catatan langkah Git (boleh dihapus)
└── README.md            # file yang lagi kamu baca ini
```

File yang **sengaja nggak di-upload** (ada di `.gitignore`):

- `node_modules/` karena isinya besar dan bisa dibuat ulang lewat `npm install`
- `dist/` karena hasil build, bisa dibuat ulang lewat `npm run build`
- `.env` karena isinya konfigurasi lokal

---

## Cara jalanin di komputer

Pastikan Node.js sudah terpasang, lalu:

```bash
# 1. clone repo
git clone https://github.com/fikrikhairi1205/FikriKhairi_Tugas6.git
cd FikriKhairi_Tugas6

# 2. pasang paket
npm install

# 3. bikin file .env dari contohnya
cp .env.example .env        # di PowerShell: Copy-Item .env.example .env

# 4. jalanin
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

### npm scripts

| Perintah | Fungsinya |
|---|---|
| `npm run dev` | Jalanin mode pengembangan (hot reload) |
| `npm run typecheck` | Cek tipe TypeScript tanpa build |
| `npm run build` | Cek tipe lalu build ke folder `dist/` |
| `npm run preview` | Coba hasil build secara lokal |

### dependencies vs devDependencies

Proyek ini cuma punya **devDependencies**: `typescript` dan `vite`. Dua-duanya cuma dipakai pas
ngembangin dan nge-build. Browser cuma nerima hasil build berupa HTML, CSS, dan JavaScript biasa,
jadi nggak ada library yang dibawa ke runtime (`dependencies` kosong).

Versi ditulis dengan semantic versioning `MAJOR.MINOR.PATCH`. Tanda `^` (misalnya `^8.4.0`) artinya
boleh update minor dan patch, tapi nggak boleh lompat ke major baru.

---

## Contoh TypeScript di kode

| Materi | Contoh | Lokasi |
|---|---|---|
| Primitive types | `string`, `number`, `boolean` | `src/utils.ts`, `src/main.ts` |
| Array | `Tugas[]` | `src/main.ts` |
| Interface | `Tugas`, `AppConfig`, `ImportMetaEnv` | `src/types.ts`, `src/vite-env.d.ts` |
| Type alias | `TugasInput` | `src/types.ts` |
| Union type | `type Status = 'belum' \| 'selesai'` | `src/types.ts` |
| Generics | `loadFromStorage<T>()`, `saveToStorage<T>()` | `src/storage.ts` |

---

## Environment variables

Konfigurasi dipisah dari kode lewat file `.env`:

```env
VITE_APP_NAME=Daftar Tugas Kuliah
VITE_APP_VERSION=1.0.0
VITE_AUTHOR_NAME=Nama Kamu
VITE_AUTHOR_NIM=000000000
```

- `.env` **nggak di-upload** ke GitHub (masuk `.gitignore`)
- `.env.example` yang di-upload, isinya cuma contoh
- Dibaca di kode pakai `import.meta.env.VITE_...` (lihat `src/config.ts`)

> Catatan penting: semua variabel `VITE_*` ikut tertanam di hasil build, jadi bisa dibaca siapa aja
> lewat browser. Makanya di sini cuma isi data non-rahasia. **Password dan API key nggak boleh ditaruh di sini.**

---

## Compiler, transpiler, dan bundler

- **Compiler** nerjemahin kode ke bentuk lain. Di sini `tsc` ngecek tipe dan nerjemahin TypeScript.
- **Transpiler** itu compiler yang nerjemahin antar bahasa yang levelnya setara, misalnya TypeScript ke
  JavaScript. Pas dev dan build, Vite cuma "ngelepas" anotasi tipe dengan cepat, tanpa ngecek tipe.
  Makanya ngecek tipenya dibagi ke `tsc` lewat `npm run typecheck` dan `npm run build`.
- **Bundler** ngegabungin banyak file (`main.ts`, `storage.ts`, CSS, dll) jadi sedikit file yang udah
  dioptimasi buat dimuat browser. Ini dikerjain Vite pas `npm run build`.

---

## Dokumentasi Git dan GitHub

Selama ngerjain, aku pakai alur Git ini: bikin branch, commit, merge, sengaja bikin conflict terus
diselesaiin, push, pull, dan bikin Pull Request.

### 1. Branch

Aku bikin beberapa branch terpisah supaya `main` tetap rapi.

![Daftar branch di GitHub](screenshots/branch.png)

### 2. Riwayat commit

![Commit](screenshots/all.png)

### 3. Merge conflict

![Tanda conflict di file](screenshots/merge.png)
![Tanda conflict di file](screenshots/merge2.png)

### 4. Menyelesaikan conflict

![Conflict sudah diselesaikan](screenshots/fixMerge.png)

### 5. Pull Request

![Pull Request](screenshots/pullRequest.png)
![Pull Request](screenshots/pullRequest1.png)

---

Muhammad Fikri Khairi, NIM 1247050107