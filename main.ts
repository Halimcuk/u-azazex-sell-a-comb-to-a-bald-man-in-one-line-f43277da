// Entry for "Sell a Comb to a Bald Man in One Line" — one absurd sales pitch,
// played dead straight: a premium umbrella sold to a goldfish.
// The joke lands in the last word: dry, underwater.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Premium umbrella, only $12, keeps you dry in any storm, so goldfish can finally stay dry underwater.";

// Hard gate: the entry must be 1 to 199 characters, one line, no dashes.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n") || /[-–—]/.test(LINE)) {
  throw new Error(`entry line fails the gate (length ${LINE.length})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
