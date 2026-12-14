// Entry point: generate the character-lock formula and write it to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The generated formula must match submission.txt byte for byte;
// any mismatch aborts before anything is written.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { generateFormula, SUBMISSION_SEED, MAX_CHARS } from "./generator.js";

const here = dirname(fileURLToPath(import.meta.url));
const expected = readFileSync(join(here, "submission.txt"), "utf8");
const formula = generateFormula(SUBMISSION_SEED);

if (formula !== expected) {
  console.error("MISMATCH: generated formula differs from submission.txt");
  console.error(`generated: ${formula.length} chars, submission.txt: ${expected.length} chars`);
  process.exit(1);
}
if (formula.length < 1 || formula.length > MAX_CHARS) {
  console.error(`formula is ${formula.length} chars, outside the 1-${MAX_CHARS} limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, formula, "utf8");
// Read back what was written: the file on disk must be the formula, byte
// for byte, with no trailing newline added or stripped.
const written = readFileSync(outPath, "utf8");
if (written !== formula) {
  console.error("MISMATCH: entry.txt on disk differs from the generated formula");
  process.exit(1);
}
console.log(`Wrote ${formula.length}-character formula to ${outPath}`);
