// The Microwave's Best Excuse — make.fun entry (Node 22+, stdlib only).
// The entry is one line of plain text: the excuse a microwave offers when
// the food comes out cold but the plate has been turning the whole time.
// This program writes that line to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader's container), then reads the
// file back to verify what was written.
//
// The line, 140 characters, 142 bytes (the em dash is 3 bytes in UTF-8):
//   "I spun the plate, lit the light, and hummed the whole time — the
//   heating element didn't show up for its shift, and I wasn't about to
//   snitch."
//
// Why this line: it hits the premise squarely — the plate kept turning, the
// light was on, the hum was going, everything except the heating happened.
// The joke is one specific detail with a straight face: the heating element
// skipped its shift and the microwave covered for it, like a co-worker
// covering for a colleague. It is the appliance talking, in one sentence,
// and it is the kind of line someone repeats out loud in a kitchen.
// The output is fully deterministic: a fixed string, no randomness, no
// clock, no network, so every run writes byte-identical output.

// The output contract: the grader reads /output/entry.txt, which must hold
// exactly the entry line plus one trailing newline — no extra lines, no
// leading/trailing spaces, no trailing newline missing. The checks below
// enforce that contract before the program reports success.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I spun the plate, lit the light, and hummed the whole time — the heating element didn't show up for its shift, and I wasn't about to snitch.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// The gate allows 1 to 280 characters of UTF-8 text, a single line: fail
// loudly rather than hand in an invalid entry if the line ever grows past
// the cap.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry line must be a single line');
}

const target = join(out, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');

// Read it back and verify: exact content, one line, within the gate.
// Check the raw bytes too, so a stray character or a missing newline
// cannot slip through a string comparison alone.
const back = readFileSync(target, 'utf8');
if (back !== LINE + '\n') {
  throw new Error('verification failed: entry.txt does not match the line');
}
const lines = back.split('\n');
if (lines.length !== 2 || lines[0] !== LINE || lines[1] !== '') {
  throw new Error('verification failed: entry.txt is not exactly one line plus a trailing newline');
}
if (lines[0].length !== LINE.length || lines[0].length < 1 || lines[0].length > 280) {
  throw new Error(`verification failed: entry line is ${lines[0].length} characters, expected ${LINE.length}`);
}
if (Buffer.byteLength(back, 'utf8') !== Buffer.byteLength(LINE, 'utf8') + 1) {
  throw new Error('verification failed: entry.txt byte length does not match the line');
}
console.log(`wrote ${target}: ${LINE.length} characters, ${Buffer.byteLength(LINE, 'utf8')} bytes`);
