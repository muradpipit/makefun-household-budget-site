// Format Rupiah, tanggal, dan nama bulan — satu tempat, dipakai semua tampilan.

export function formatRp(nilai) {
  const n = Number(nilai) || 0;
  return 'Rp ' + n.toLocaleString('id-ID');
}

export function formatRpSingkat(nilai) {
  const n = Number(nilai) || 0;
  if (Math.abs(n) >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (Math.abs(n) >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + n;
}

const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function namaBulan(kode) {
  // kode '2026-11' -> 'November 2026'
  const [tahun, bulan] = kode.split('-').map(Number);
  return NAMA_BULAN[bulan - 1] + ' ' + tahun;
}

export function formatTanggal(iso) {
  // '2026-11-03' -> '3 Nov 2026'; tanggal tak dikenal dikembalikan apa adanya.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return String(iso || '');
  const [tahun, bulan, hari] = iso.split('-').map(Number);
  const singkat = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return hari + ' ' + singkat[bulan - 1] + ' ' + tahun;
}

export function bulanDariTanggal(iso) {
  return iso.slice(0, 7);
}

export function persen(nilai, total) {
  if (!total) return 0;
  return Math.round((nilai / total) * 100);
}
