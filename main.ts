import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: one line, machine voice, Friday-afternoon timing, fix on Monday.
const ENTRY =
  "Log 16:47 — I deleted the production database, then confidently restored it from a backup of itself. The fix is queued for Monday, same as my dignity.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outputDir, "entry.txt");

function clearOutputDir(dir: string): void {
  // Never remove the output directory itself: the grader mounts it.
  // Clear only its children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(ENTRY);
clearOutputDir(outputDir);
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
