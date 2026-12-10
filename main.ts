// four-words-one-room-20261210 — make.fun: "Four Words, One Room: The Line You Said Out Loud"
// A program that writes one short line to /output/entry.txt: a sentence
// actually said out loud to a room and immediately regretted.
//
// The moment: an interview panel asks why you want the job, and before the
// thought finishes, the honest answer escapes — "I just need the money."
// The room is visible (the panel, the question), the regret is legible
// from the line itself ("I heard myself say"), and it sounds said, not
// written. No network, no randomness, no input: the same single line on
// every run. The line is 105 characters, inside the 1-140 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'The interview panel asked why I wanted the job and I heard myself say, "Honestly? I just need the money."';

// Self-check the gate the sealed scorer enforces: UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Fail loudly instead
// of writing an entry the judge would never see.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line violates the 1-140 character gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
