// Drama Queen Houseplant entry (Node 22, standard library only).
// Writes one fixed line, in the voice of a houseplant nobody has
// watered, to /output/entry.txt. Deterministic: the same bytes on
// every run. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "Day 47 without water: I have begun photosynthesizing out of spite and legally changing my name to Dust.";

const length = [...LINE].length;
// Gate, matching the kit's sealed scorer (RULES.txt): the entry must be
// UTF-8 text of 1 to 140 characters, a single line, and not only white
// space. Anything outside that is refused before it is judged.
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;
if (length < MIN_LENGTH || length > MAX_LENGTH) {
  throw new Error(`entry line must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read back what was written and confirm it is byte-identical to the
// entry line, so a partial or transformed write fails loudly instead of
// shipping a corrupted file to the judge.
if (readFileSync(entryPath, "utf8") !== LINE) {
  throw new Error("written entry does not match the entry line");
}
