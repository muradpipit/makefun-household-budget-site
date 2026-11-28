// Grafik digambar sendiri di <canvas> — tanpa library eksternal, tanpa jaringan.
// Dua jenis: diagram donat (pengeluaran per kategori) dan grafik batang (tren bulanan).
// Setiap fungsi menggambar ulang dari data yang diberikan, tajam di layar retina.

import { formatRpSingkat } from './format.js';

function siapkanCanvas(canvas, tinggiCss) {
  const dpr = window.devicePixelRatio || 1;
  const lebar = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(lebar * dpr);
  canvas.height = Math.round(tinggiCss * dpr);
  canvas.style.height = tinggiCss + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, lebar, tinggi: tinggiCss };
}

export function gambarDonat(canvas, potongan) {
  // potongan: [{ label, nilai, warna }]
  const { ctx, lebar, tinggi } = siapkanCanvas(canvas, 260);
  const total = potongan.reduce((s, p) => s + p.nilai, 0);
  ctx.clearRect(0, 0, lebar, tinggi);
  if (!total) {
    ctx.fillStyle = '#6b7280';
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada pengeluaran bulan ini.', lebar / 2, tinggi / 2);
    return;
  }
  const cx = lebar / 2;
  const cy = tinggi / 2;
  const rLuar = Math.min(lebar, tinggi) / 2 - 14;
  const rDalam = rLuar * 0.62;
  let sudut = -Math.PI / 2;
  for (const p of potongan) {
    const bagian = (p.nilai / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rLuar, sudut, sudut + bagian);
    ctx.closePath();
    ctx.fillStyle = p.warna;
    ctx.fill();
    // Garis putih tipis antar-irisan supaya batas kategori terbaca.
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    sudut += bagian;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, rDalam, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = '#1f2937';
  ctx.font = 'bold 17px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(formatRpSingkat(total), cx, cy - 2);
  ctx.fillStyle = '#6b7280';
  ctx.font = '13px sans-serif';
  ctx.fillText('total keluar', cx, cy + 18);
}

export function gambarBatang(canvas, seri) {
  // seri: [{ label, pemasukan, pengeluaran }]
  const { ctx, lebar, tinggi } = siapkanCanvas(canvas, 280);
  ctx.clearRect(0, 0, lebar, tinggi);
  const maks = Math.max(...seri.flatMap((s) => [s.pemasukan, s.pengeluaran]), 1);
  const padKiri = 64;
  const padBawah = 30;
  const padAtas = 14;
  const areaLebar = lebar - padKiri - 16;
  const areaTinggi = tinggi - padAtas - padBawah;
  const n = seri.length;
  const lebarKelompok = areaLebar / n;
  const lebarBatang = Math.min(26, (lebarKelompok - 18) / 2);

  // Garis grid + label sumbu kiri
  ctx.font = '12px sans-serif';
  ctx.fillStyle = '#6b7280';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const nilai = (maks / 4) * i;
    const y = padAtas + areaTinggi - (areaTinggi * i) / 4;
    ctx.strokeStyle = '#e5e7eb';
    ctx.beginPath();
    ctx.moveTo(padKiri, y);
    ctx.lineTo(lebar - 8, y);
    ctx.stroke();
    ctx.fillText(formatRpSingkat(nilai), padKiri - 8, y + 4);
  }

  seri.forEach((s, i) => {
    const x0 = padKiri + i * lebarKelompok + (lebarKelompok - lebarBatang * 2 - 6) / 2;
    const tinggiMasuk = (s.pemasukan / maks) * areaTinggi;
    const tinggiKeluar = (s.pengeluaran / maks) * areaTinggi;
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(x0, padAtas + areaTinggi - tinggiMasuk, lebarBatang, tinggiMasuk);
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(x0 + lebarBatang + 6, padAtas + areaTinggi - tinggiKeluar, lebarBatang, tinggiKeluar);
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'center';
    ctx.font = '12px sans-serif';
    ctx.fillText(s.label, padKiri + i * lebarKelompok + lebarKelompok / 2, tinggi - 8);
  });
}
