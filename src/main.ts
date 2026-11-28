import './style.css';
import { config } from './config';
import type { Filter, Status, Tugas, TugasInput } from './types';
import { loadFromStorage, saveToStorage } from './storage';
import { escapeHtml, formatTanggal, labelSisa, sisaHari } from './utils';

const STORAGE_KEY = 'daftar-tugas-kuliah:v1';

// Data awal hanya dipakai saat penyimpanan masih kosong.
const dataAwal: Tugas[] = [
  { id: 1, judul: 'Tugas Pertemuan 6: aplikasi daftar tugas', matkul: 'Pengembangan Aplikasi Web', deadline: '', status: 'belum' },
  { id: 2, judul: 'Baca materi TypeScript generics', matkul: 'Pengembangan Aplikasi Web', deadline: '', status: 'selesai' },
];

// ---- State aplikasi ----
let daftar: Tugas[] = loadFromStorage<Tugas[]>(STORAGE_KEY, dataAwal);
let filterAktif: Filter = 'semua';
let sedangEditId: number | null = null;

// ---- Elemen DOM ----
function ambil<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Elemen #${id} tidak ditemukan`);
  return el as T;
}

const form = ambil<HTMLFormElement>('form-tugas');
const inputJudul = ambil<HTMLInputElement>('judul');
const inputMatkul = ambil<HTMLInputElement>('matkul');
const inputDeadline = ambil<HTMLInputElement>('deadline');
const errorJudul = ambil<HTMLParagraphElement>('judul-error');
const btnSubmit = ambil<HTMLButtonElement>('btn-submit');
const btnBatal = ambil<HTMLButtonElement>('btn-batal');
const formTitle = ambil<HTMLHeadingElement>('form-title');
const listEl = ambil<HTMLUListElement>('tugas-list');
const ringkasEl = ambil<HTMLParagraphElement>('ringkas');

// ---- Logika data ----
function simpan(): void {
  saveToStorage<Tugas[]>(STORAGE_KEY, daftar);
}

function idBaru(): number {
  return daftar.reduce((maks, t) => Math.max(maks, t.id), 0) + 1;
}

function tambahTugas(input: TugasInput): void {
  daftar = [...daftar, { id: idBaru(), status: 'belum', ...input }];
}

function ubahTugas(id: number, input: TugasInput): void {
  daftar = daftar.map((t) => (t.id === id ? { ...t, ...input } : t));
}

function hapusTugas(id: number): void {
  daftar = daftar.filter((t) => t.id !== id);
}

function gantiStatus(id: number): void {
  daftar = daftar.map((t) => {
    if (t.id !== id) return t;
    const statusBaru: Status = t.status === 'selesai' ? 'belum' : 'selesai';
    return { ...t, status: statusBaru };
  });
}

function tugasTersaring(): Tugas[] {
  const hasil = filterAktif === 'semua' ? daftar : daftar.filter((t) => t.status === filterAktif);
  // Belum selesai di atas, lalu urut tenggat terdekat (tanpa tenggat di akhir).
  return [...hasil].sort((a, b) => {
    if (a.status !== b.status) return a.status === 'belum' ? -1 : 1;
    if (a.deadline === b.deadline) return a.id - b.id;
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return a.deadline.localeCompare(b.deadline);
  });
}

// ---- Tampilan ----
function render(): void {
  const belum = daftar.filter((t) => t.status === 'belum').length;
  ringkasEl.textContent =
    daftar.length === 0 ? 'Belum ada tugas.' : `${belum} belum selesai dari ${daftar.length} tugas`;

  const tampil = tugasTersaring();
  if (tampil.length === 0) {
    const pesan =
      daftar.length === 0
        ? 'Daftar masih kosong. Isi formulir di samping untuk menambah tugas pertama.'
        : 'Tidak ada tugas pada filter ini.';
    listEl.innerHTML = `<li class="kosong">${pesan}</li>`;
    return;
  }

  listEl.innerHTML = tampil
    .map((t) => {
      const selesai: boolean = t.status === 'selesai';
      const sisa = sisaHari(t.deadline);
      const mendesak: boolean = !selesai && sisa !== null && sisa <= 1;
      const label = labelSisa(t.deadline, selesai);
      return `
      <li class="tugas ${selesai ? 'tugas--selesai' : ''} ${mendesak ? 'tugas--mendesak' : ''}" data-id="${t.id}">
        <input type="checkbox" class="tugas__cek" aria-label="Tandai &quot;${escapeHtml(t.judul)}&quot; selesai" ${selesai ? 'checked' : ''} />
        <div class="tugas__isi">
          <p class="tugas__judul">${escapeHtml(t.judul)}</p>
          <p class="tugas__meta">
            ${t.matkul ? `<span>${escapeHtml(t.matkul)}</span>` : ''}
            <span>${formatTanggal(t.deadline)}</span>
            ${label ? `<span class="tugas__sisa">${label}</span>` : ''}
          </p>
        </div>
        <span class="status status--${t.status}">${selesai ? 'Selesai' : 'Belum selesai'}</span>
        <div class="tugas__aksi">
          <button type="button" class="btn btn--kecil" data-aksi="edit">Edit</button>
          <button type="button" class="btn btn--kecil btn--bahaya" data-aksi="hapus">Hapus</button>
        </div>
      </li>`;
    })
    .join('');
}

function setModeForm(editId: number | null): void {
  sedangEditId = editId;
  const edit = editId !== null;
  formTitle.textContent = edit ? 'Edit tugas' : 'Tambah tugas';
  btnSubmit.textContent = edit ? 'Simpan perubahan' : 'Tambah tugas';
  btnBatal.hidden = !edit;
}

function resetForm(): void {
  form.reset();
  errorJudul.hidden = true;
  inputJudul.removeAttribute('aria-invalid');
  setModeForm(null);
}

// ---- Event ----
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const judul = inputJudul.value.trim();
  if (!judul) {
    errorJudul.hidden = false;
    inputJudul.setAttribute('aria-invalid', 'true');
    inputJudul.focus();
    return;
  }
  const input: TugasInput = {
    judul,
    matkul: inputMatkul.value.trim(),
    deadline: inputDeadline.value,
  };
  if (sedangEditId === null) tambahTugas(input);
  else ubahTugas(sedangEditId, input);
  simpan();
  resetForm();
  render();
});

btnBatal.addEventListener('click', resetForm);

inputJudul.addEventListener('input', () => {
  if (inputJudul.value.trim()) {
    errorJudul.hidden = true;
    inputJudul.removeAttribute('aria-invalid');
  }
});

listEl.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const item = target.closest<HTMLElement>('.tugas');
  if (!item) return;
  const id = Number(item.dataset.id);

  if (target.classList.contains('tugas__cek')) {
    gantiStatus(id);
    simpan();
    render();
    return;
  }

  const aksi = target.dataset.aksi;
  if (aksi === 'edit') {
    const t = daftar.find((x) => x.id === id);
    if (!t) return;
    inputJudul.value = t.judul;
    inputMatkul.value = t.matkul;
    inputDeadline.value = t.deadline;
    setModeForm(id);
    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    inputJudul.focus();
  } else if (aksi === 'hapus') {
    const t = daftar.find((x) => x.id === id);
    if (t && window.confirm(`Hapus tugas "${t.judul}"?`)) {
      hapusTugas(id);
      if (sedangEditId === id) resetForm();
      simpan();
      render();
    }
  }
});

document.querySelectorAll<HTMLButtonElement>('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    filterAktif = chip.dataset.filter as Filter;
    document.querySelectorAll<HTMLButtonElement>('.chip').forEach((c) => {
      c.setAttribute('aria-pressed', String(c === chip));
    });
    render();
  });
});

// ---- Konfigurasi dari .env ----
document.title = config.nama;
ambil('app-title').textContent = config.nama;
ambil('app-version').textContent = `v${config.versi}`;
ambil('footer-info').textContent = config.penulis
  ? `${config.penulis} · NIM ${config.nim} · Pengembangan Aplikasi Web`
  : 'Pengembangan Aplikasi Web';

render();
