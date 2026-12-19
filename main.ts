// "The Two-Hour Contract" — one excuse for being late to work
// (Node 22, standard library only). The program writes the single line to
// entry.txt in the output directory, after checking it against the gate:
// 1 to 500 characters, and the brief's limit of 160 characters or fewer.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The snooze button as a contract negotiation: five innocent minutes,
// signed in a sleepy haze, with a two-hour clause nobody read. The excuse
// owns the lateness and still lands the twist in one breath.
const LINE =
  "Sorry I'm late — my alarm offered five more minutes, I accepted, and somehow signed a two-hour contract.";

if (LINE.length < 1 || LINE.length > 500) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..500 gate`);
}
if (LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, over the 160-character brief`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(
  `wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters) — five minutes, two-hour clause`,
);
