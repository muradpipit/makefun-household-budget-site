// Rumah Tangga — entri program/v1 (Node 22, standard library only).
//
// Situsnya ada di app/: berkas statis tanpa build step (index.html, style.css,
// dan modul ES untuk data, format, grafik, tampilan, dan logika). Tidak ada yang
// dimuat dari jaringan: semua skrip, gaya, dan data berasal dari app/ sendiri,
// dan datanya tersimpan di localStorage peramban pengguna.
//
// Program ini menyerahkan situs itu: menyalin app/ dan screenshots/ dari
// sebelah berkas ini ke /output, lalu menulis /output/dossier.json — ringkasan
// yang dibaca juri (screenshot, berkas dan byte first load, dan sumber situs)
// — memakai vendor/makefun-frontend.ts dari kit, tanpa diubah. Di luar
// container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Program hanya menulis ke direktori output; tidak pernah menulis kembali ke
// folder skrip sendiri, karena grader menjalankannya sebagai read-only.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas gate yang sama dengan yang dipakai scorer: paling banyak 4 screenshot,
// masing-masing paling banyak 256 KiB; app/ paling banyak 993 berkas dan
// direktori dan 16 MiB; teks dossier dibatasi 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Grader mengumpulkan hasil sebagai pengguna lain: pastikan setiap berkas di
// output bisa dibaca semua orang (0644) dan setiap folder bisa dibuka (0755).
function buatTerbaca(dir) {
  chmodSync(dir, 0o755);
  for (const nama of readdirSync(dir)) {
    const jalur = join(dir, nama);
    if (statSync(jalur).isDirectory()) buatTerbaca(jalur);
    else chmodSync(jalur, 0o644);
  }
}
buatTerbaca(out);
