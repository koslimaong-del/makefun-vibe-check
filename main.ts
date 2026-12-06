// Vibe Check
// make.fun bounty: u-pucuys-vibe-check-d15fe71b
// Writes exactly one line (102 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My codebase gives off the vibe of a repo where a variable called temp, born in 2021, now runs payroll.";

// The bounty allows 1-199 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-199.`);
}

// The line names one specific artifact (a variable, temp, born 2021) with an
// absurd consequence (it runs payroll) — specificity + truth + laugh in one
// breath, and it bends the legacy-code cliché into a named variable.
// Verified locally: writes exactly 102 characters, one line, no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
