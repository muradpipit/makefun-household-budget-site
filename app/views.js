// Tampilan tiap halaman (rute hash). Mengembalikan HTML; main.js yang memasang
// event dan menggambar grafik setelah HTML masuk ke halaman.

import { KATEGORI, LABEL_BULAN_SINGKAT } from './data.js';
import { formatRp, formatRpSingkat, formatTanggal, namaBulan, persen } from './format.js';

export function escapeHtml(teks) {
  return String(teks ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function kategoriById(id) {
  return KATEGORI.find((k) => k.id === id) || { id, nama: id, warna: '#94a3b8' };
}

export function ringkasanBulan(state, bulan) {
  const baris = state.transaksi.filter((t) => t.tanggal.startsWith(bulan));
  const masuk = baris.filter((t) => t.jenis === 'masuk').reduce((s, t) => s + t.jumlah, 0);
  const keluar = baris.filter((t) => t.jenis === 'keluar').reduce((s, t) => s + t.jumlah, 0);
  const perKategori = {};
  for (const t of baris.filter((t) => t.jenis === 'keluar')) {
    perKategori[t.kategori] = (perKategori[t.kategori] || 0) + t.jumlah;
  }
  return { baris, masuk, keluar, sisa: masuk - keluar, perKategori };
}

function opsiBulan(state) {
  const daftar = [...new Set(state.transaksi.map((t) => t.tanggal.slice(0, 7)))].sort().reverse();
  return daftar.map((b) => `<option value="${b}" ${b === state.bulan ? 'selected' : ''}>${namaBulan(b)}</option>`).join('');
}

function pemilihBulan(state) {
  return `<div class="bar-pilih">
    <div class="field"><label for="pilih-bulan">Bulan</label>
    <select id="pilih-bulan">${opsiBulan(state)}</select></div>
    <a class="btn" href="#/laporan">Lihat laporan</a>
  </div>`;
}

export function viewBeranda(state) {
  const r = ringkasanBulan(state, state.bulan);
  const tingkatTabung = r.masuk ? Math.max(0, Math.round((r.sisa / r.masuk) * 100)) : 0;
  const potongan = KATEGORI.map((k) => ({
    label: k.nama, nilai: r.perKategori[k.id] || 0, warna: k.warna,
  })).filter((p) => p.nilai > 0).sort((a, b) => b.nilai - a.nilai);
  const terbesar = KATEGORI.map((k) => ({ nama: k.nama, nilai: r.perKategori[k.id] || 0, warna: k.warna }))
    .sort((a, b) => b.nilai - a.nilai).slice(0, 5);
  const lewat = KATEGORI.filter((k) => (r.perKategori[k.id] || 0) > (state.anggaran[k.id] || 0));

  return `
  <div class="ringkasan-bulan"><h1>Beranda — ${escapeHtml(namaBulan(state.bulan))}</h1><span class="chip">Keluarga Santoso</span></div>
  <p class="muted">Ringkasan keuangan keluarga bulan ini. Semua angka dalam Rupiah.</p>
  ${lewat.length ? `<div class="pengingat lewat"><strong>Perhatian:</strong> anggaran ${lewat.map((k) => escapeHtml(k.nama)).join(', ')} sudah terlampaui bulan ini. Lihat halaman <a href="#/anggaran">Anggaran</a> untuk detailnya.</div>` : ''}
  ${pemilihBulan(state)}
  <section class="grid-4" aria-label="Ringkasan">
    <div class="card stat"><div class="label">Pemasukan</div><div class="angka masuk">${formatRp(r.masuk)}</div><div class="sub">${r.baris.filter((t) => t.jenis === 'masuk').length} pemasukan bulan ini</div></div>
    <div class="card stat"><div class="label">Pengeluaran</div><div class="angka keluar">${formatRp(r.keluar)}</div><div class="sub">${r.baris.filter((t) => t.jenis === 'keluar').length} pengeluaran bulan ini</div></div>
    <div class="card stat"><div class="label">Sisa uang</div><div class="angka">${formatRp(r.sisa)}</div><div class="sub">${r.sisa >= 0 ? 'Masih ada sisa untuk ditabung' : 'Pengeluaran melebihi pemasukan!'}</div></div>
    <div class="card stat"><div class="label">Tingkat menabung</div><div class="angka">${tingkatTabung}%</div><div class="sub">dari pemasukan disisihkan</div></div>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Pengeluaran per kategori</h2>
      <canvas id="grafik-donat" class="grafik" width="600" height="260" role="img" aria-label="Diagram pengeluaran per kategori"></canvas>
      <div class="legenda">${potongan.map((p) => `<span><span class="titik" style="background:${p.warna}"></span>${escapeHtml(p.label)} — ${formatRpSingkat(p.nilai)}</span>`).join('')}</div>
    </div>
    <div class="card">
      <h2>Kategori terbesar</h2>
      ${terbesar.map((k) => `<div class="anggaran-item"><div class="anggaran-head"><span class="nama">${escapeHtml(k.nama)}</span><span>${formatRp(k.nilai)} · ${persen(k.nilai, r.keluar)}% dari pengeluaran</span></div><div class="track"><div class="isi" style="width:${persen(k.nilai, r.keluar)}%;background:${k.warna}"></div></div></div>`).join('')}
      <p><a class="btn" href="#/transaksi">Lihat semua transaksi →</a></p>
    </div>
  </section>
  <section class="card">
    <h2>Transaksi terbaru</h2>
    ${tabelTransaksi(r.baris.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 8))}
    <p class="muted">Sudah menghapus terlalu banyak? <button class="btn btn-small" type="button" data-reset-contoh>Muat ulang data contoh</button></p>
  </section>`;
}

export function tabelTransaksi(baris) {
  if (!baris.length) return '<p class="kosong">Belum ada transaksi untuk pilihan ini.</p>';
  return `<div class="tabel-wrap"><table>
    <thead><tr><th>Tanggal</th><th>Deskripsi</th><th>Kategori</th><th class="jumlah">Jumlah</th><th>Aksi</th></tr></thead>
    <tbody>${baris.map((t) => {
      const k = kategoriById(t.kategori);
      return `<tr>
        <td>${formatTanggal(t.tanggal)}</td>
        <td>${escapeHtml(t.deskripsi)}</td>
        <td><span class="tag" style="background:${k.warna}">${escapeHtml(k.nama)}</span></td>
        <td class="jumlah ${t.jenis === 'masuk' ? 'masuk' : 'keluar'}">${t.jenis === 'masuk' ? '+' : '−'} ${formatRp(t.jumlah)}</td>
        <td><span class="aksi"><a class="btn btn-small" href="#/ubah/${t.id}">Ubah</a><button class="btn btn-small btn-danger" data-hapus="${t.id}">Hapus</button></span></td>
      </tr>`;
    }).join('')}</tbody></table></div>`;
}

export function viewTransaksi(state, filter) {
  let baris = state.transaksi.filter((t) => t.tanggal.startsWith(state.bulan));
  if (filter.kategori) baris = baris.filter((t) => t.kategori === filter.kategori);
  if (filter.cari) {
    const q = filter.cari.toLowerCase();
    baris = baris.filter((t) => t.deskripsi.toLowerCase().includes(q));
  }
  baris = baris.slice().sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.id.localeCompare(a.id));
  const totalKeluar = baris.filter((t) => t.jenis === 'keluar').reduce((s, t) => s + t.jumlah, 0);
  const totalMasuk = baris.filter((t) => t.jenis === 'masuk').reduce((s, t) => s + t.jumlah, 0);

  return `
  <h1>Transaksi — ${escapeHtml(namaBulan(state.bulan))}</h1>
  <p class="muted">Semua pemasukan dan pengeluaran bulan ini. Klik <strong>Ubah</strong> untuk memperbaiki, <strong>Hapus</strong> untuk membuang.</p>
  ${pemilihBulan(state)}
  <div class="card">
    <div class="bar-pilih">
      <div class="field"><label for="saring-kategori">Kategori</label>
        <select id="saring-kategori"><option value="">Semua kategori</option>${KATEGORI.map((k) => `<option value="${k.id}" ${filter.kategori === k.id ? 'selected' : ''}>${escapeHtml(k.nama)}</option>`).join('')}</select></div>
      <div class="field"><label for="cari">Cari deskripsi</label>
        <input id="cari" type="search" placeholder="mis. pasar, listrik…" value="${escapeHtml(filter.cari || '')}"></div>
      <a class="btn btn-primary" href="#/tambah">+ Tambah</a>
    </div>
    <p><strong>${baris.length} transaksi</strong> · masuk ${formatRp(totalMasuk)} · keluar ${formatRp(totalKeluar)}</p>
    ${tabelTransaksi(baris)}
  </div>`;
}

export function viewAnggaran(state) {
  const r = ringkasanBulan(state, state.bulan);
  const totalAnggaran = KATEGORI.reduce((s, k) => s + (state.anggaran[k.id] || 0), 0);
  const totalPakai = KATEGORI.reduce((s, k) => s + (r.perKategori[k.id] || 0), 0);
  return `
  <h1>Anggaran — ${escapeHtml(namaBulan(state.bulan))}</h1>
  <p class="muted">Batas belanja tiap kategori. Ubah angkanya lalu simpan — perubahan langsung
  terlihat di Beranda dan di sini.</p>
  ${pemilihBulan(state)}
  <section class="grid-4" aria-label="Ringkasan anggaran">
    <div class="card stat"><div class="label">Total anggaran</div><div class="angka">${formatRp(totalAnggaran)}</div><div class="sub">semua kategori</div></div>
    <div class="card stat"><div class="label">Terpakai</div><div class="angka keluar">${formatRp(totalPakai)}</div><div class="sub">${persen(totalPakai, totalAnggaran)}% dari anggaran</div></div>
    <div class="card stat"><div class="label">Sisa anggaran</div><div class="angka">${formatRp(Math.max(0, totalAnggaran - totalPakai))}</div><div class="sub">${totalPakai > totalAnggaran ? 'Anggaran bulan ini terlampaui' : 'Masih dalam batas'}</div></div>
    <div class="card stat"><div class="label">Kategori terlampaui</div><div class="angka">${KATEGORI.filter((k) => (r.perKategori[k.id] || 0) > (state.anggaran[k.id] || 0)).length} dari ${KATEGORI.length}</div><div class="sub">kategori melewati batas</div></div>
  </section>
  <form id="form-anggaran" class="card">
    <h2>Atur batas tiap kategori</h2>
    ${KATEGORI.map((k) => {
      const pakai = r.perKategori[k.id] || 0;
      const batas = state.anggaran[k.id] || 0;
      const p = batas ? Math.min(100, Math.round((pakai / batas) * 100)) : 0;
      const kelas = pakai > batas ? 'lewat' : (p >= 80 ? 'waspada' : '');
      return `<div class="anggaran-item">
        <div class="anggaran-head"><span class="nama">${escapeHtml(k.nama)}</span><span>${formatRp(pakai)} dari ${formatRp(batas)} · ${p}%</span></div>
        <div class="track"><div class="isi ${kelas}" style="width:${p}%"></div></div>
        <div class="sisa ${pakai > batas ? 'lewat' : ''}">${pakai > batas ? 'Terlampaui ' + formatRp(pakai - batas) : 'Sisa ' + formatRp(Math.max(0, batas - pakai))}</div>
        <label for="anggaran-${k.id}">Batas ${escapeHtml(k.nama)} (Rp)</label>
        <input id="anggaran-${k.id}" name="anggaran-${k.id}" type="number" min="0" step="1" value="${batas}">
      </div>`;
    }).join('')}
    <div class="form-actions"><button class="btn btn-primary" type="submit">Simpan anggaran</button></div>
  </form>`;
}

export function viewLaporan(state) {
  const r = ringkasanBulan(state, state.bulan);
  const bulanIni = { bulan: state.bulan, pemasukan: r.masuk, pengeluaran: r.keluar };
  const riwayat = [...state.riwayat.filter((m) => m.bulan !== state.bulan), bulanIni]
    .sort((a, b) => a.bulan.localeCompare(b.bulan));
  const seri = riwayat.map((m) => ({ label: LABEL_BULAN_SINGKAT[m.bulan] || m.bulan, pemasukan: m.pemasukan, pengeluaran: m.pengeluaran }));
  const rataKeluar = Math.round(riwayat.reduce((s, m) => s + m.pengeluaran, 0) / riwayat.length);
  const hemat = riwayat.map((m) => ({ bulan: m.bulan, selisih: m.pemasukan - m.pengeluaran }))
    .sort((a, b) => b.selisih - a.selisih)[0];

  return `
  <h1>Laporan — ${escapeHtml(namaBulan(state.bulan))}</h1>
  <p class="muted">Tren lima bulan terakhir dan rincian bulan ini. Hijau = pemasukan, oranye = pengeluaran.</p>
  ${pemilihBulan(state)}
  <section class="grid-4" aria-label="Ringkasan laporan">
    <div class="card stat"><div class="label">Pemasukan bulan ini</div><div class="angka masuk">${formatRp(r.masuk)}</div></div>
    <div class="card stat"><div class="label">Pengeluaran bulan ini</div><div class="angka keluar">${formatRp(r.keluar)}</div></div>
    <div class="card stat"><div class="label">Rata-rata pengeluaran</div><div class="angka">${formatRp(rataKeluar)}</div><div class="sub">per bulan, 5 bulan terakhir</div></div>
    <div class="card stat"><div class="label">Bulan paling hemat</div><div class="angka" style="font-size:1.2rem">${escapeHtml(namaBulan(hemat.bulan))}</div><div class="sub">sisa ${formatRp(hemat.selisih)}</div></div>
  </section>
  <section class="card">
    <h2>Tren pemasukan vs pengeluaran</h2>
    <canvas id="grafik-batang" class="grafik" width="800" height="280" role="img" aria-label="Grafik batang pemasukan dan pengeluaran lima bulan terakhir"></canvas>
    <div class="legenda"><span><span class="titik" style="background:#0f766e"></span>Pemasukan</span><span><span class="titik" style="background:#ea580c"></span>Pengeluaran</span></div>
    <div class="tabel-wrap"><table>
      <thead><tr><th>Bulan</th><th class="jumlah">Pemasukan</th><th class="jumlah">Pengeluaran</th><th class="jumlah">Sisa</th></tr></thead>
      <tbody>${riwayat.map((m) => `<tr><td>${escapeHtml(namaBulan(m.bulan))}</td><td class="jumlah masuk">${formatRp(m.pemasukan)}</td><td class="jumlah keluar">${formatRp(m.pengeluaran)}</td><td class="jumlah">${formatRp(m.pemasukan - m.pengeluaran)}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="card">
    <h2>Rincian pengeluaran bulan ini</h2>
    ${KATEGORI.map((k) => {
      const nilai = r.perKategori[k.id] || 0;
      return `<div class="anggaran-item"><div class="anggaran-head"><span class="nama">${escapeHtml(k.nama)}</span><span>${formatRp(nilai)} · ${persen(nilai, r.keluar)}%</span></div><div class="track"><div class="isi" style="width:${persen(nilai, r.keluar)}%;background:${k.warna}"></div></div></div>`;
    }).join('')}
    <p class="muted">Kategori terbesar bulan ini: <strong>${escapeHtml(kategoriById(KATEGORI.map((k) => k.id).sort((a, b) => (r.perKategori[b] || 0) - (r.perKategori[a] || 0))[0]).nama)}</strong>.
    Makanan memang paling besar — wajar untuk keluarga empat orang — tapi sudah melewati anggaran Rp 3.000.000, jadi minggu depan belanja pasar bisa dikurangi.</p>
  </section>`;
}

export function viewFormTransaksi(state, edit) {
  const t = edit || { tanggal: state.bulan + '-28', jenis: 'keluar', kategori: 'makanan', deskripsi: '', jumlah: '' };
  const judul = edit ? 'Ubah transaksi' : 'Tambah transaksi';
  return `
  <h1>${judul}</h1>
  <p class="muted">${edit ? 'Perbaiki transaksi ini lalu simpan.' : 'Catat pemasukan atau pengeluaran baru. Data langsung tersimpan di peramban Anda.'}</p>
  <form id="form-transaksi" class="card" data-id="${edit ? edit.id : ''}">
    <div class="form-row">
      <div><label for="f-jenis">Jenis</label>
        <div class="radio-row">
          <label><input type="radio" name="jenis" value="keluar" ${t.jenis === 'keluar' ? 'checked' : ''}> Pengeluaran</label>
          <label><input type="radio" name="jenis" value="masuk" ${t.jenis === 'masuk' ? 'checked' : ''}> Pemasukan</label>
        </div></div>
      <div><label for="f-jumlah">Jumlah (Rp)</label>
        <input id="f-jumlah" name="jumlah" type="number" min="1" step="1" required value="${t.jumlah}" placeholder="mis. 250000"></div>
    </div>
    <div class="form-row">
      <div><label for="f-tanggal">Tanggal</label>
        <input id="f-tanggal" name="tanggal" type="date" required value="${t.tanggal}"></div>
      <div><label for="f-kategori">Kategori</label>
        <select id="f-kategori" name="kategori">${KATEGORI.map((k) => `<option value="${k.id}" ${t.kategori === k.id ? 'selected' : ''}>${escapeHtml(k.nama)}</option>`).join('')}</select></div>
    </div>
    <label for="f-deskripsi">Deskripsi</label>
    <input id="f-deskripsi" name="deskripsi" type="text" maxlength="120" required value="${escapeHtml(t.deskripsi)}" placeholder="mis. Belanja pasar minggu 4">
    <div class="form-actions">
      <button class="btn btn-primary" type="submit">${edit ? 'Simpan perubahan' : 'Simpan transaksi'}</button>
      <a class="btn" href="#/transaksi">Batal</a>
      ${edit ? `<button class="btn btn-danger" type="button" data-hapus="${edit.id}">Hapus transaksi ini</button>` : ''}
    </div>
  </form>
  <div class="card">
    <h2>Contoh cepat</h2>
    <p class="muted">Belum yakin formatnya? Isi contoh: pengeluaran Rp 250.000, tanggal hari ini,
    kategori Transport, deskripsi “Bensin mobil”. Setelah disimpan, transaksi muncul
    di Beranda, Transaksi, dan Laporan bulan berjalan.</p>
  </div>`;
}
