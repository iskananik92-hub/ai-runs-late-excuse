// One Line, One Excuse: The AI Runs Late
// Writes a single funny excuse to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late \u2014 I asked myself for clarification and I'm still waiting on my own reply.";

// Count characters as Unicode code points, so multi-byte characters
// (like the em dash) count as one character, as the gate intends.
function charCount(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const length = charCount(text);
  if (length < 1 || length > 140) {
    throw new Error(`Entry fails the 1-140 character gate (length ${length}).`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry fails the gate: it is only whitespace.");
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
}

function main(): void {
  checkGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  // Read back and confirm the file is byte-exact and still in the gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("Written entry.txt does not match the entry line.");
  }
  checkGate(written);
  console.log(`Wrote ${charCount(LINE)}-character entry to ${outPath}`);
}

main();
