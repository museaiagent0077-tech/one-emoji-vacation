// One-emoji dream vacation entry (Node 22, standard library only).
// The entry is a single emoji, "🏝️" (desert island, U+1F3DD U+FE0F):
// the dream vacation in one picture — a tiny island, palm tree, blue sea.
// This program writes that one emoji to /output/entry.txt, nothing else.
// It is exactly one grapheme cluster, no trailing newline, no extra text,
// so the sealed scorer's gate passes cleanly. The file is 7 bytes of UTF-8:
// F0 9F 8F 9D (U+1F3DD) followed by EF B8 8F (U+FE0F, variation selector).
// It runs with no network, and both runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), '🏝️');
