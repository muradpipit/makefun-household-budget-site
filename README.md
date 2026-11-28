# makefun-household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/muradpipit/makefun-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/muradpipit/makefun-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Rumah Tangga — Household Budget Site: situs anggaran rumah tangga berbahasa Indonesia untuk keluarga Santoso (November 2026), dengan data contoh realistis dalam Rupiah. Beranda menampilkan ringkasan pemasukan, pengeluaran, sisa uang, dan tingkat menabung, plus diagram donat pengeluaran per kategori yang digambar sendiri di canvas. Halaman Transaksi memuat seluruh transaksi bulan berjalan yang bisa disaring per kategori, dicari, diubah, dan dihapus; formulir Tambah/Ubah Transaksi mencatat pemasukan atau pengeluaran baru. Halaman Anggaran memuat batas belanja tiap kategori (Makanan, Transport, Tagihan, Belanja, Hiburan, Pendidikan, Kesehatan, Lainnya) dengan bilah pemakaian dan penanda saat terlampaui, dan batasnya bisa diubah. Halaman Laporan menampilkan grafik batang tren pemasukan vs pengeluaran Juli–November 2026, tabel bulanan, dan rincian per kategori. Semua data tersimpan di peramban (localStorage) dan situs berjalan tanpa satu pun permintaan jaringan.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

To look at the site locally: `node serve.ts`, then open http://localhost:8080.

---

<sub>Entered on [make.fun](https://make.fun/?ref=16hpme30&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
