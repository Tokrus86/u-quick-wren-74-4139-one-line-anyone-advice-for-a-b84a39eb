// One Line, Anyone: Advice for a Fresh Start — the entry's hand-in program
// (Node 22, standard library only). It writes a single line of advice for
// someone starting over to /output/entry.txt — one sentence, 101 characters,
// no trailing spaces, no extra lines. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const line =
  'Leave one drawer unpacked on purpose — a fresh start needs somewhere the old life can still find you.';

// Gate: the entry must be one line, 1-120 UTF-8 characters, not only whitespace.
if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`entry.txt written (${line.length} characters) to ${out}`);
