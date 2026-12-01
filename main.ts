// Funniest One-Line Programmer Horoscope — make.fun entry.
// Node 22+, standard library only. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), with no trailing newline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'The moon enters your house of merge conflicts: this week you will resolve one by accepting both versions and letting production pick a winner.';

// The competition gate: /output/entry.txt must be UTF-8 text of 1 to 159
// characters, not only white space. Fail loudly instead of shipping an
// entry the judge would never see.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${ENTRY.length} characters, outside the 1-159 character gate`,
  );
}
if (ENTRY.includes('\n')) {
  throw new Error('entry must be a single line');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
