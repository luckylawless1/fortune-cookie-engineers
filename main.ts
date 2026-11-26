// Fortune Cookie Funnies for Engineers — make.fun bounty entry.
//
// Writes one fortune cookie message for a software engineer to
// /output/entry.txt. The gate: UTF-8 text, a single line, 1 to 120
// characters, not only white space.
//
// The fortune: a bug that refuses to reproduce in private is exactly
// the bug that shows up on stage, in front of everyone.
import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "The bug you cannot reproduce will appear during your live demo, in front of everyone.";

// Self-check the gate before writing: a single line, 1 to 120
// characters, not only white space, valid UTF-8.
if (
  FORTUNE.length < 1 ||
  FORTUNE.length > 120 ||
  FORTUNE.includes("\n") ||
  FORTUNE.trim().length === 0
) {
  throw new Error(
    `fortune fails the gate (${FORTUNE.length} chars): ${JSON.stringify(FORTUNE)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE + "\n", "utf8");
console.log(FORTUNE);
