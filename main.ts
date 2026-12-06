// Vibe Check
// make.fun bounty: u-pucuys-vibe-check-d15fe71b
// Writes exactly one line (113 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My codebase gives off the vibe of a garage sale run by a hoarder who labels every box 'important, do not delete'.";

// The bounty allows 1-199 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-199.`);
}

// Verified locally: writes exactly 113 characters, one line, no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
