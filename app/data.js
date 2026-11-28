// Data contoh keluarga Santoso, November 2026. Semua angka dalam Rupiah.
// Dipakai hanya saat pertama kali dibuka; setelah itu data tersimpan di localStorage
// dan perubahan pengguna (tambah/ubah/hapus) yang dipakai.

export const KELUARGA = {
  nama: 'Keluarga Santoso',
  anggota: ['Budi (ayah)', 'Sari (ibu)', 'Dimas (12 th)', 'Nadia (8 th)'],
  bulanAktif: '2026-11',
};

export const KATEGORI = [
  { id: 'makanan', nama: 'Makanan', warna: '#e07856' },
  { id: 'transport', nama: 'Transport', warna: '#3f8efc' },
  { id: 'tagihan', nama: 'Tagihan', warna: '#d97706' },
  { id: 'belanja', nama: 'Belanja', warna: '#8e6cc8' },
  { id: 'hiburan', nama: 'Hiburan', warna: '#e35d8a' },
  { id: 'pendidikan', nama: 'Pendidikan', warna: '#2fa37c' },
  { id: 'kesehatan', nama: 'Kesehatan', warna: '#0ea5a4' },
  { id: 'lainnya', nama: 'Lainnya', warna: '#94a3b8' },
];

export const ANGGARAN_AWAL = {
  makanan: 3000000,
  transport: 1200000,
  tagihan: 2500000,
  belanja: 1500000,
  hiburan: 800000,
  pendidikan: 1000000,
  kesehatan: 600000,
  lainnya: 500000,
};

export const LABEL_BULAN_SINGKAT = {
  '2026-07': 'Jul', '2026-08': 'Agu', '2026-09': 'Sep', '2026-10': 'Okt', '2026-11': 'Nov',
};

// Riwayat ringkas Juli–Oktober 2026 untuk grafik tren (angka nyata dari catatan keluarga).
export const RIWAYAT_BULANAN = [
  { bulan: '2026-07', pemasukan: 14200000, pengeluaran: 8900000 },
  { bulan: '2026-08', pemasukan: 14650000, pengeluaran: 9200000 },
  { bulan: '2026-09', pemasukan: 13900000, pengeluaran: 8700000 },
  { bulan: '2026-10', pemasukan: 14650000, pengeluaran: 9800000 },
];

// Transaksi November 2026. jenis: 'masuk' | 'keluar'. id unik per baris.
export const TRANSAKSI_AWAL = [
  { id: 't01', tanggal: '2026-11-01', jenis: 'keluar', kategori: 'pendidikan', deskripsi: 'Les matematika Dimas', jumlah: 600000 },
  { id: 't02', tanggal: '2026-11-02', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 1', jumlah: 450000 },
  { id: 't03', tanggal: '2026-11-02', jenis: 'keluar', kategori: 'hiburan', deskripsi: 'Langganan streaming keluarga', jumlah: 149000 },
  { id: 't04', tanggal: '2026-11-03', jenis: 'masuk', kategori: 'lainnya', deskripsi: 'Gaji Budi — November', jumlah: 12500000 },
  { id: 't05', tanggal: '2026-11-03', jenis: 'keluar', kategori: 'transport', deskripsi: 'Bensin mobil', jumlah: 250000 },
  { id: 't06', tanggal: '2026-11-04', jenis: 'keluar', kategori: 'tagihan', deskripsi: 'Listrik PLN', jumlah: 685000 },
  { id: 't07', tanggal: '2026-11-05', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 1', jumlah: 385000 },
  { id: 't08', tanggal: '2026-11-05', jenis: 'keluar', kategori: 'tagihan', deskripsi: 'Air PDAM', jumlah: 145000 },
  { id: 't09', tanggal: '2026-11-06', jenis: 'keluar', kategori: 'tagihan', deskripsi: 'Internet rumah', jumlah: 349000 },
  { id: 't10', tanggal: '2026-11-07', jenis: 'keluar', kategori: 'transport', deskripsi: 'Tol dan parkir', jumlah: 180000 },
  { id: 't11', tanggal: '2026-11-08', jenis: 'keluar', kategori: 'belanja', deskripsi: 'Baju sekolah Nadia', jumlah: 620000 },
  { id: 't12', tanggal: '2026-11-09', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 2', jumlah: 520000 },
  { id: 't13', tanggal: '2026-11-10', jenis: 'keluar', kategori: 'tagihan', deskripsi: 'Iuran RT dan keamanan', jumlah: 100000 },
  { id: 't14', tanggal: '2026-11-11', jenis: 'keluar', kategori: 'hiburan', deskripsi: 'Bioskop keluarga', jumlah: 240000 },
  { id: 't15', tanggal: '2026-11-12', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 2', jumlah: 410000 },
  { id: 't16', tanggal: '2026-11-13', jenis: 'keluar', kategori: 'tagihan', deskripsi: 'Gas LPG 12 kg', jumlah: 125000 },
  { id: 't17', tanggal: '2026-11-14', jenis: 'keluar', kategori: 'transport', deskripsi: 'Bensin mobil', jumlah: 250000 },
  { id: 't18', tanggal: '2026-11-15', jenis: 'masuk', kategori: 'lainnya', deskripsi: 'Proyek desain lepas Sari', jumlah: 1800000 },
  { id: 't19', tanggal: '2026-11-15', jenis: 'keluar', kategori: 'pendidikan', deskripsi: 'Buku pelajaran Nadia', jumlah: 275000 },
  { id: 't20', tanggal: '2026-11-16', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 3', jumlah: 475000 },
  { id: 't21', tanggal: '2026-11-17', jenis: 'keluar', kategori: 'kesehatan', deskripsi: 'Obat dan vitamin', jumlah: 210000 },
  { id: 't22', tanggal: '2026-11-18', jenis: 'keluar', kategori: 'transport', deskripsi: 'Ojek online', jumlah: 165000 },
  { id: 't23', tanggal: '2026-11-19', jenis: 'keluar', kategori: 'belanja', deskripsi: 'Peralatan dapur', jumlah: 430000 },
  { id: 't24', tanggal: '2026-11-20', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 3', jumlah: 390000 },
  { id: 't25', tanggal: '2026-11-21', jenis: 'keluar', kategori: 'kesehatan', deskripsi: 'Periksa gigi Dimas', jumlah: 450000 },
  { id: 't26', tanggal: '2026-11-22', jenis: 'keluar', kategori: 'hiburan', deskripsi: 'Makan di luar akhir pekan', jumlah: 385000 },
  { id: 't27', tanggal: '2026-11-24', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 4', jumlah: 445000 },
  { id: 't28', tanggal: '2026-11-24', jenis: 'keluar', kategori: 'transport', deskripsi: 'Bensin mobil', jumlah: 200000 },
  { id: 't29', tanggal: '2026-11-25', jenis: 'keluar', kategori: 'lainnya', deskripsi: 'Hadiah ulang tahun nenek', jumlah: 300000 },
  { id: 't30', tanggal: '2026-11-27', jenis: 'keluar', kategori: 'makanan', deskripsi: 'Belanja pasar minggu 4', jumlah: 320000 },
  { id: 't31', tanggal: '2026-11-28', jenis: 'masuk', kategori: 'lainnya', deskripsi: 'Jual sepeda bekas', jumlah: 350000 },
];
