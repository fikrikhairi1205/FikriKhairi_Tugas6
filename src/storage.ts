// ---- Generics sederhana ----
// <T> adalah tipe "placeholder": fungsi yang sama bisa dipakai
// untuk menyimpan/membaca tipe data apa pun dengan tetap type-safe.

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // penyimpanan penuh / diblokir: abaikan, aplikasi tetap jalan di memori
  }
}
