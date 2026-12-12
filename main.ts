// Your Wallet the Day After Payday: One Honest Line
// Writes a single honest line, in the wallet's own voice, to
// /output/entry.txt. The gate wants UTF-8, one line, 1-200 characters,
// and not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The wallet speaks for itself: yesterday it was briefly, delusionally
// wealthy; by mid-morning rent, groceries and one "just one" jacket had
// reduced it to guarding its last thirty-seven dollars like an heirloom.
const honestLine =
  "Yesterday I held $2,847 and felt rich; by 9:14 a.m. rent ($1,650), a $212 grocery run, and 'just one' $189 jacket left me guarding $37 like a family heirloom.";

function assertEntryShape(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${length}`);
  }
}

function main(): void {
  // Validate before touching the filesystem, so a malformed line can
  // never leave a stale or partial entry behind for the grader.
  assertEntryShape(honestLine);

  const outputDir = dirname(OUTPUT_PATH);
  mkdirSync(outputDir, { recursive: true });

  // No trailing newline: the file is exactly the one line, byte for byte.
  writeFileSync(OUTPUT_PATH, honestLine, { encoding: "utf8" });

  const charCount = [...honestLine].length;
  console.log(`entry.txt: ${charCount} characters, one line`);
  console.log(honestLine);
}

main();
