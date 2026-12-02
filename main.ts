// Drama Queen Houseplant entry (Node 22, standard library only).
// Writes one fixed line, in the voice of a houseplant nobody has
// watered, to /output/entry.txt. Deterministic: the same bytes on
// every run. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "Day 47 without water: I have begun photosynthesizing out of spite and legally changing my name to Dust.";

const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
