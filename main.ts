import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Houseplant's One-Line Review of You — make.fun entry.
// One line, 1-199 Unicode code points, written to entry.txt.
const line =
  "You praise my 'growth spurt.' Those long pale internodes are me crawling toward the window. I'm not thriving; I'm leaving, slowly.";

// Gate counts Unicode code points; spread iterates code points, not UTF-16 units.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 199) {
  throw new Error(`entry.txt must be 1-199 code points, got ${codePoints}`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be whitespace-only");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
