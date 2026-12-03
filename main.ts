// An entry for make.fun's "Explain make.fun to a Grandma" bounty (program/v1,
// Node 22, standard library only): the explanation is the explanation.txt
// beside this file, and the program checks it against the gate and writes it
// to /output/entry.txt. The gate takes UTF-8 text of 1 to 280 characters that
// is not only white space, and the judge reads exactly the bytes written, so
// write no line end you do not mean to show.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Read the explanation, hold it to the competition's gate (UTF-8 text of
// 1 to 280 characters, not only white space), then write exactly those
// bytes: the judge reads the file as submitted, so no line end is added.
const text = readFileSync(new URL('./explanation.txt', import.meta.url), 'utf-8');
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(`explanation.txt must be 1-280 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf-8');
