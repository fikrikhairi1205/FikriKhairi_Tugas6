// Fungsi kecil dengan primitive types: string, number, boolean.

export function escapeHtml(teks: string): string {
  return teks
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatTanggal(iso: string): string {
  if (!iso) return 'Tanpa tenggat';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Selisih hari dari hari ini ke tenggat (negatif = sudah lewat).
export function sisaHari(iso: string): number | null {
  if (!iso) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  const tenggat = new Date(y, m - 1, d);
  return Math.round((tenggat.getTime() - hariIni.getTime()) / 86_400_000);
}

export function labelSisa(iso: string, selesai: boolean): string {
  if (selesai) return '';
  const sisa = sisaHari(iso);
  if (sisa === null) return '';
  if (sisa < 0) return `Terlambat ${Math.abs(sisa)} hari`;
  if (sisa === 0) return 'Hari ini';
  if (sisa === 1) return 'Besok';
  return `${sisa} hari lagi`;
}
