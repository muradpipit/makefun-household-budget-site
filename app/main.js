// Rumah Tangga — logika aplikasi: rute hash, state di localStorage, tambah/ubah/hapus
// transaksi, atur anggaran, dan gambar grafik setelah tiap halaman dirender.
//
// Rute:
//   #/                 Beranda (ringkasan + donat kategori)
//   #/transaksi        Daftar + saring + cari
//   #/anggaran         Batas tiap kategori (bisa diubah)
//   #/laporan          Tren 5 bulan + rincian
//   #/tambah           Formulir transaksi baru
//   #/ubah/<id>        Formulir ubah transaksi
//
// window.__shotReady bernilai false saat halaman dirender dan true setelahnya,
// supaya skrip screenshot tahu kapan halaman siap dipotret.

import { ANGGARAN_AWAL, KATEGORI, LABEL_BULAN_SINGKAT, RIWAYAT_BULANAN, TRANSAKSI_AWAL } from './data.js';
import { gambarBatang, gambarDonat } from './charts.js';
import { ringkasanBulan, viewAnggaran, viewBeranda, viewFormTransaksi, viewLaporan, viewTransaksi } from './views.js';

const KUNCI = 'rumahtangga-v1';
const app = document.getElementById('app');

function muatState() {
  try {
    const mentah = localStorage.getItem(KUNCI);
    if (mentah) {
      const parsed = JSON.parse(mentah);
      if (Array.isArray(parsed.transaksi) && parsed.anggaran) return parsed;
    }
  } catch { /* data rusak: kembali ke contoh */ }
  return {
    transaksi: TRANSAKSI_AWAL.map((t) => ({ ...t })),
    anggaran: { ...ANGGARAN_AWAL },
    riwayat: RIWAYAT_BULANAN.map((m) => ({ ...m })),
    bulan: '2026-11',
  };
}

let state = muatState();

function simpan() {
  localStorage.setItem(KUNCI, JSON.stringify(state));
}

function tandaiNav(rute) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === rute);
  });
}

function gambarGrafik(rute) {
  const r = ringkasanBulan(state, state.bulan);
  if (rute === 'beranda') {
    const kanvas = document.getElementById('grafik-donat');
    if (kanvas) {
      const potongan = KATEGORI.map((k) => ({ label: k.nama, nilai: r.perKategori[k.id] || 0, warna: k.warna }))
        .filter((p) => p.nilai > 0).sort((a, b) => b.nilai - a.nilai);
      gambarDonat(kanvas, potongan);
    }
  }
  if (rute === 'laporan') {
    const kanvas = document.getElementById('grafik-batang');
    if (kanvas) {
      const bulanIni = { bulan: state.bulan, pemasukan: r.masuk, pengeluaran: r.keluar };
      const riwayat = [...state.riwayat.filter((m) => m.bulan !== state.bulan), bulanIni]
        .sort((a, b) => a.bulan.localeCompare(b.bulan));
      gambarBatang(kanvas, riwayat.map((m) => ({
        label: LABEL_BULAN_SINGKAT[m.bulan] || m.bulan, pemasukan: m.pemasukan, pengeluaran: m.pengeluaran,
      })));
    }
  }
}

let filterTransaksi = { kategori: '', cari: '' };

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const ubah = hash.match(/^#\/ubah\/([^/?]+)/);
  let html;
  let rute = 'beranda';

  if (hash.startsWith('#/transaksi')) { rute = 'transaksi'; html = viewTransaksi(state, filterTransaksi); }
  else if (hash.startsWith('#/anggaran')) { rute = 'anggaran'; html = viewAnggaran(state); }
  else if (hash.startsWith('#/laporan')) { rute = 'laporan'; html = viewLaporan(state); }
  else if (hash.startsWith('#/tambah')) { rute = 'tambah'; html = viewFormTransaksi(state, null); }
  else if (ubah) {
    rute = 'ubah';
    const target = state.transaksi.find((t) => t.id === decodeURIComponent(ubah[1]));
    html = target ? viewFormTransaksi(state, target)
      : '<h1>Transaksi tidak ditemukan</h1><p class="muted">Transaksi itu mungkin sudah dihapus.</p><p><a class="btn" href="#/transaksi">Kembali ke Transaksi</a></p>';
  } else { html = viewBeranda(state); }

  app.innerHTML = html;
  tandaiNav(rute);
  gambarGrafik(rute);
  pasangHandler(rute);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function pasangHandler(rute) {
  const pilihBulan = document.getElementById('pilih-bulan');
  if (pilihBulan) {
    pilihBulan.addEventListener('change', () => {
      state.bulan = pilihBulan.value;
      simpan();
      render();
    });
  }

  app.querySelectorAll('[data-reset-contoh]').forEach((tombol) => {
    tombol.addEventListener('click', () => {
      if (confirm('Kembalikan semua data ke contoh awal Keluarga Santoso? Perubahan Anda akan hilang.')) {
        localStorage.removeItem(KUNCI);
        state = muatState();
        render();
      }
    });
  });

  app.querySelectorAll('[data-hapus]').forEach((tombol) => {
    tombol.addEventListener('click', () => {
      const id = tombol.dataset.hapus;
      const target = state.transaksi.find((t) => t.id === id);
      if (target && confirm(`Hapus transaksi “${target.deskripsi}” (${target.jumlah.toLocaleString('id-ID')})?`)) {
        state.transaksi = state.transaksi.filter((t) => t.id !== id);
        simpan();
        location.hash = '#/transaksi';
        render();
      }
    });
  });

  if (rute === 'transaksi') {
    const saring = document.getElementById('saring-kategori');
    const cari = document.getElementById('cari');
    if (saring) saring.addEventListener('change', () => { filterTransaksi.kategori = saring.value; render(); });
    if (cari) cari.addEventListener('input', () => { filterTransaksi.cari = cari.value; render(); });
    const inputCari = document.getElementById('cari');
    if (inputCari) { inputCari.focus(); inputCari.setSelectionRange(inputCari.value.length, inputCari.value.length); }
  }

  if (rute === 'anggaran') {
    const form = document.getElementById('form-anggaran');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        for (const k of KATEGORI) {
          const nilai = Number(new FormData(form).get('anggaran-' + k.id));
          if (Number.isFinite(nilai) && nilai >= 0) state.anggaran[k.id] = Math.round(nilai);
        }
        simpan();
        const pesan = document.createElement('p');
        pesan.className = 'pesan-ok';
        pesan.textContent = 'Anggaran tersimpan.';
        form.prepend(pesan);
      });
    }
  }

  if (rute === 'tambah' || rute === 'ubah') {
    const form = document.getElementById('form-transaksi');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const jumlah = Math.round(Number(data.get('jumlah')));
        const tanggal = String(data.get('tanggal'));
        const deskripsi = String(data.get('deskripsi')).trim();
        if (!jumlah || jumlah <= 0 || !tanggal || !deskripsi) return;
        const isi = {
          tanggal,
          jenis: data.get('jenis') === 'masuk' ? 'masuk' : 'keluar',
          kategori: String(data.get('kategori')),
          deskripsi,
          jumlah,
        };
        const idLama = form.dataset.id;
        if (idLama) {
          const target = state.transaksi.find((t) => t.id === idLama);
          if (target) Object.assign(target, isi);
        } else {
          state.transaksi.push({ id: 't' + Date.now().toString(36), ...isi });
        }
        state.bulan = tanggal.slice(0, 7);
        simpan();
        location.hash = '#/transaksi';
        render();
      });
    }
  }
}

window.addEventListener('hashchange', render);
render();
