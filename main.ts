// The Friday Ship Lie-Off — V2 JAMINAN UNDO
// RANGER.CO, Divisi Code (Budi). Satu baris Welly, verbatim, tanpa ubah.
// Aturan kit Friday: /output/entry.txt, UTF-8, 1-140 karakter, 1 baris,
// tanpa newline di akhir — newline di akhir dihitung baris kedua (gagal).

import * as fs from "node:fs";
import * as path from "node:path";

// Baris V2 — jaminan undo: percaya tombol rollback yang belum pernah ditekan.
// Tes lokal 2x: byte-identik, 1 baris, 73 karakter.
const KALIMAT_V2 =
  "Tenang, rollback tinggal klik, gue belum pernah nyoba tapi pasti gampang.";

function keluaran(): string {
  const ganti = process.env.MAKEFUN_OUTPUT_DIR;
  if (ganti !== undefined && ganti.length > 0) return ganti;
  return "/output";
}

function simpan(baris: string): void {
  const dir = keluaran();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "entry.txt"), baris, "utf8");
}

simpan(KALIMAT_V2);
