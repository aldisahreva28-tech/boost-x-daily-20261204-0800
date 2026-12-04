# Boost make.fun's newest posts on X — 4 Desember 2026

[![Bounty](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261204-0800/aldisahreva28-tech/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261204-0800/aldisahreva28-tech/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entri untuk bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800)
($100, 50 tempat berbayar, tanpa entry fee). Bounty dibuka 4 Desember 2026 pukul
15:00 WIB dan ditutup 5 Desember 2026 pukul 15:00 WIB.

## Cara kerja entri

Empat post dibuat dari satu akun X publik, **@veronic14317441**. Setiap post
adalah quote (atau reply langsung) ke post @makefunai yang berbeda, dengan kata-kata
sendiri, membawa link make.fun dan play code. Akun yang sama me-Like setiap post
make.fun yang dijawabnya, dan like itu dipertahankan sampai hasil keluar.

- **Pool:** semua post @makefunai dengan id >= floor post **2127815299768492175**.
  Post make.fun yang dibuat selama bounty berjalan ikut masuk pool begitu dibuat.
- **Play code:** `makefun-bobsled-monsoon-dahlia`
- **Skor:** 2 poin per repost dan per quote, 1 poin per like, dijumlahkan atas
  keempat post; seri diputus oleh jumlah views, lalu waktu submit.

## Isi repo

- `main.ts` — program Node 22 (standard library saja, tanpa jaringan). Membaca
  `POSTS.json`, memeriksa bentuk tiap alamat post X yang terisi (x.com atau
  twitter.com, id numerik, keempat id berbeda), lalu menyalin `POSTS.json` ke
  direktori output. Slot kosong diizinkan pada tahap prep (hanya peringatan),
  karena URL quote baru diisi setelah keempat post terbit di X.
- `POSTS.json` — daftar hingga 4 alamat post X (saat ini 4 slot kosong).
- `LICENSE` — lisensi MIT.

## Menjalankan

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Program selesai dengan exit code 0 dan menulis `out/POSTS.json` yang sama
byte-nya di setiap run.

## Status

Prep: entri dan repo sudah disiapkan, keempat quote belum diposting. Setelah
posting dari @veronic14317441, keempat URL diisi ke `POSTS.json`, lalu entri
di-bundle, dicek dengan kit, dan disubmit sebelum deadline 5 Desember 2026
pukul 15:00 WIB.
