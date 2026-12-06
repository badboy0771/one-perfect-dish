// One Perfect Dish — Soto Ayam Lamongan (make.fun entry).
// Writes one concrete Indonesian recipe to /output/entry.txt
// and prints it to stdout. Node 22+ stdlib only.
//
// The recipe is built from labelled parts so every section earns its
// place: a title, one appetising line, measured ingredients, and
// ordered steps a first-time cook can follow without guessing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const TITLE = "SOTO AYAM LAMONGAN";

const INTRO =
  "Kuah kuning bening, harum kunyit dan serai, disiram panas ke ayam " +
  "kampung suwir, soun, dan koya gurih yang lumer. Soto paling dicari " +
  "di Jawa Timur.";

const INGREDIENTS = [
  "1 ekor ayam kampung (±1 kg)",
  "2 liter air",
  "3 batang serai (memarkan)",
  "4 lembar daun jeruk",
  "2 ruas lengkuas",
  "5 siung bawang putih",
  "8 bawang merah",
  "3 cm kunyit",
  "2 cm jahe",
  "1 sdt ketumbar",
  "1 sdt garam",
  "1 sdt gula",
  "100 g soun",
  "2 butir telur rebus",
  "100 g tauge",
  "2 batang seledri",
  "bawang goreng",
  "jeruk nipis",
  "sambal",
  "koya (kerupuk udang + bawang putih goreng, tumbuk)",
];

const STEPS = [
  "Rebus ayam 40 menit api sedang sampai empuk; angkat, suwir dagingnya.",
  "Haluskan bawang, kunyit, jahe, ketumbar; tumis sampai harum.",
  "Masukkan ke kaldu dengan serai, daun jeruk, lengkuas; didihkan 10 menit.",
  "Tata di mangkuk: soun, tauge, ayam suwir, telur belah dua.",
  "Siram kuah mendidih, taburi seledri, bawang goreng, dan sesendok koya.",
  "Peras jeruk nipis, tambah sambal.",
  "Sajikan selagi mengepul — kuahnya ringan, gurih, dan wangi.",
];

const MAX_CHARS = 1000;

function buildRecipe(): string {
  const ingredients = `Bahan (4 porsi): ${INGREDIENTS.join(", ")}.`;
  const steps = `Cara: ${STEPS.join(" ")}`;
  return [TITLE, "", INTRO, "", ingredients, "", steps].join("\n").trim();
}

function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  const n = charCount(text);
  if (n < 1) throw new Error("entry is empty");
  if (n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, over the ${MAX_CHARS} limit`);
  }
  if (!text.includes(TITLE)) throw new Error("entry lost its dish title");
}

function main(): void {
  const text = buildRecipe();
  validate(text);

  // The grader runs with cwd `/` (read-only): always write to the
  // absolute path /output/entry.txt, never to a relative path.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");

  // Read back immediately: the file the judge sees must be exactly
  // the text we built. Fail loudly instead of shipping a stale file.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== text) {
    throw new Error("round-trip check failed: /output/entry.txt differs");
  }

  // Convenience mirror next to this script for local runs; the grader
  // sandbox may be read-only there, so never let it break the entry.
  try {
    const here = dirname(fileURLToPath(import.meta.url));
    writeFileSync(join(here, "entry.txt"), text, "utf8");
  } catch {
    // Ignore: the absolute /output/entry.txt above is the real entry.
  }

  console.error(
    `wrote /output/entry.txt (${charCount(text)} chars, ` +
      `${Buffer.byteLength(text, "utf8")} bytes)`,
  );
  process.stdout.write(text + "\n");
}

main();
