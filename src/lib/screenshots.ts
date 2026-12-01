import { readFileSync } from "node:fs";
import path from "node:path";

export type Size = { width: number; height: number };

// Membaca ukuran PNG dari header-nya, sehingga screenshot baru otomatis
// mendapat bingkai yang sesuai (HP atau desktop) tanpa konfigurasi.
export function screenshotSize(slug: string, n: number): Size | null {
  try {
    const file = readFileSync(path.join(process.cwd(), "public", "images", "projects", slug, `${n}.png`));
    return { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
  } catch {
    return null;
  }
}
