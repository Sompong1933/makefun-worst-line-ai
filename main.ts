// make.fun bounty: The Worst Line an AI Could Say
// Writes a single-line pickup line (under 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I analyzed 10,000 faces today, but my loss function only converged on yours.";

// The sealed scorer only accepts 1–140 characters of non-whitespace text.
if (LINE.trim().length === 0 || LINE.length > 140) {
  throw new Error(
    `Line must be 1-140 characters, got ${LINE.length}: ${JSON.stringify(LINE)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to /output/entry.txt`);
console.log(LINE);
