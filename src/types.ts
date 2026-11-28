// ---- Type alias & union type ----
// Status hanya boleh salah satu dari dua string ini.
export type Status = 'belum' | 'selesai';

// Filter = semua status ditambah opsi "semua".
export type Filter = 'semua' | Status;

// ---- Interface ----
export interface Tugas {
  id: number;
  judul: string;
  matkul: string;
  deadline: string; // format YYYY-MM-DD
  status: Status;
}

// Data yang diisi pengguna di form (tanpa id & status).
export type TugasInput = Omit<Tugas, 'id' | 'status'>;

export interface AppConfig {
  nama: string;
  versi: string;
  penulis: string;
  nim: string;
}
