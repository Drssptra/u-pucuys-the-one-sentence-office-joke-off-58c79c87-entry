// The One-Sentence Office Joke-Off — entry program.
//
// Writes one original office-life joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). The file holds exactly one sentence with
// no trailing newline; the same line is echoed to stdout for the log.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a single sentence, kept well under the 200-character gate.
const JOKE =
  "Our printer has performance anxiety: it only jams when the CEO walks past, so IT books it a quiet room and a pep talk before his visits.";

// Sanity guard: one sentence, non-empty, inside the 1-199 gate.
const MAX_CHARS = 199;
if (JOKE.length < 1 || JOKE.length > MAX_CHARS) {
  throw new Error(`entry is ${JOKE.length} characters, outside the 1-${MAX_CHARS} gate`);
}
if (JOKE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// A sentence ends on . ! or ? — the joke carries exactly one of those.
const sentences = JOKE.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(JOKE);
