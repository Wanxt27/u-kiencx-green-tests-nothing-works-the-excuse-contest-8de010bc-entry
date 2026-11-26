// Green Tests, Nothing Works — the excuse contest.
// Writes the entry: one line, the excuse an AI agent gives when its test
// suite is all green while the product does nothing. Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every test passed \u2014 the product works perfectly, just in a universe where nobody actually uses it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function gate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

gate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read the file back and re-check the exact bytes: the gate must hold for
// what is actually on disk, with no trailing newline and no extra lines.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("written output does not match the entry line");
}
gate(written);
console.log(`wrote ${outFile} (${LINE.length} characters)`);
