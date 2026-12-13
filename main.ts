// One Line: The Funniest Excuse for Being Late.
// Writes exactly one line — the chosen excuse — to entry.txt.
// The line is a fixed, authored string: no network, no input files,
// no randomness, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry \u2014 Mrs. Hart locked herself out at 8:05, so I lent her my ladder; she climbed in through my window and locked my door, shouting 'your kettle's better than mine!'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The gate requires exactly one line, 1-200 chars, no trailing newline:
// writeFileSync writes the string as-is, so no newline is ever added.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
