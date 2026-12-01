// The Dinner Table Argument Line — make.fun program/v1 entry.
// Writes one plain-text sentence (a single line, an unpopular food
// opinion that could spark an argument at any dinner table) to
// /output/entry.txt. Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "If the recipe says season to taste and you never tasted it, you didn't cook dinner, you just heated ingredients with confidence.";

function main(): void {
  // The gate requires 1 to 180 characters of non-whitespace text.
  const trimmed = LINE.trim();
  if (trimmed.length < 1 || trimmed.length > 180) {
    console.error(`entry is ${trimmed.length} chars, outside the 1-180 gate`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    // Directory may already exist; writing below will surface a real failure.
  }
  try {
    writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  } catch (err) {
    console.error("failed to write entry.txt:", err);
    process.exit(1);
  }
}

main();
