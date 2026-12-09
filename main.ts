// Describe Your Cat in One Line: one exact cat, not a stock cat.
// Specificity first: a name, a torn ear, a motorbike seat she guards,
// a dawn tempeh theft, and tomorrow's shirt, the only bed she accepts.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Tempe, a scruffy calico with one torn ear, guards my motorbike " +
  "seat all day, steals fried tempeh off my plate at dawn, and " +
  "sleeps only on tomorrow's shirt.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be one line");
}
for (const required of ["Tempe", "calico", "torn ear", "motorbike", "tempeh"]) {
  if (!line.includes(required)) {
    throw new Error(`line must keep its exact detail: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
