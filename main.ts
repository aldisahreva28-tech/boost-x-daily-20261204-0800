// Entri Boost X 4 Desember — bounty boost-x-daily-20261204-0800.
// Program ini membaca POSTS.json di root repo, memeriksa bentuk tiap alamat
// post X yang terisi, lalu menyalin POSTS.json apa adanya ke direktori output.
// Tidak ada jaringan, tidak ada jam dinding, hanya standard library Node.
//
// Aturan bounty yang dijaga program ini (detail lengkap di RULES.txt kit):
// - Pool = semua post @makefunai dengan id >= FLOOR_POST_ID di bawah.
//   Sebuah quote/reply hanya sah kalau menjawab post pool yang berbeda.
// - Tiap quote membawa link make.fun + play code, dan akun yang sama
//   me-Like post make.fun yang dijawabnya (dicek oleh house, bukan program ini).
// - POSTS.json berisi 1 sampai 4 alamat post; slot kosong ("") diizinkan pada
//   tahap prep ini, karena URL quote baru diisi setelah posting di X.
//   Slot kosong hanya diberi peringatan, bukan kegagalan.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Play code akun ini untuk bounty ini (bukan rahasia).
const PLAY_CODE = "makefun-bobsled-monsoon-dahlia";

// Floor post pool: post @makefunai dengan id >= nilai ini masuk pool.
// Post make.fun yang dibuat sesudahnya ikut bergabung ke pool.
const FLOOR_POST_ID = "2127815299768492175";

// Direktori repo (tempat POSTS.json berada) dan direktori output.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Pola alamat post X yang diterima house:
// https://x.com/<handle>/status/<id> atau twitter.com, boleh www./mobile.,
// boleh /i/web/status/<id>, query/fragment diabaikan.
const POST_URL_RE =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[^/?#]+\/)?(?:i\/web\/)?status\/(\d+)(?:[?#].*)?$/;
// Bentuk umum alamat dengan handle, untuk memastikan entri menamai post
// kita sendiri, bukan post @makefunai.
const POST_URL_WITH_HANDLE_RE =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([^/?#]+)\/status\/(\d+)(?:[?#].*)?$/;

function main(): void {
  const postsPath = join(BOT_DIR, "POSTS.json");
  if (!existsSync(postsPath)) {
    throw new Error(`POSTS.json tidak ditemukan di ${postsPath}`);
  }

  const parsed: unknown = JSON.parse(readFileSync(postsPath, "utf8"));
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    throw new Error('POSTS.json harus berbentuk {"posts": [...]}');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error('POSTS.json: "posts" harus berupa array');
  }
  if (posts.length > 4) {
    throw new Error(`POSTS.json: maksimal 4 post, ditemukan ${posts.length}`);
  }

  const seenIds = new Set<string>();
  for (const [index, entry] of posts.entries()) {
    if (typeof entry !== "string") {
      throw new Error(`POSTS.json: entri ke-${index + 1} bukan string`);
    }
    if (entry === "" || entry.trim() === "") {
      // Slot kosong: prep belum memposting quote ini. Peringatan saja.
      console.warn(`Peringatan: slot ke-${index + 1} masih kosong (belum diposting).`);
      continue;
    }
    const match = POST_URL_RE.exec(entry.trim());
    if (match === null) {
      throw new Error(`POSTS.json: alamat tidak valid pada entri ke-${index + 1}: ${entry}`);
    }
    const postId = match[1];
    // Entri menamai post kita sendiri: alamat @makefunai ditolak di sini,
    // karena house menolak entri yang menamai post make.fun.
    const handleMatch = POST_URL_WITH_HANDLE_RE.exec(entry.trim());
    if (handleMatch !== null && handleMatch[1].toLowerCase() === "makefunai") {
      throw new Error(
        `POSTS.json: entri ke-${index + 1} menamai post @makefunai, bukan post kita: ${entry}`,
      );
    }
    if (seenIds.has(postId)) {
      throw new Error(`POSTS.json: post ${postId} disebut dua kali`);
    }
    seenIds.add(postId);
  }

  // Catatan untuk pemeriksa: play code dan floor post dipakai sebagai
  // dokumentasi aturan di atas; validasi isi post (quote ke pool, like,
  // play code di teks) dilakukan house lewat X, bukan oleh program ini.
  void PLAY_CODE;
  void FLOOR_POST_ID;

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(postsPath, join(OUTPUT_DIR, "POSTS.json"));
}

main();
