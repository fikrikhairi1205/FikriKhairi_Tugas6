import type { AppConfig } from './types';

// Membaca konfigurasi dari file .env (hanya yang berawalan VITE_).
export const config: AppConfig = {
  nama: import.meta.env.VITE_APP_NAME ?? 'Daftar Tugas Kuliah',
  versi: import.meta.env.VITE_APP_VERSION ?? '0.0.0',
  penulis: import.meta.env.VITE_AUTHOR_NAME ?? '',
  nim: import.meta.env.VITE_AUTHOR_NIM ?? '',
};
