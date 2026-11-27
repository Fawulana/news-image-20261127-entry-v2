// news-image-20261127 entry (Node 22, standard library only).
//
// The artwork is a newspaper front page for Friday 27 November 2026, held in
// this repository as entry.png: six verified stories of the day (Kuwait drone
// strike, Gaza, US Thanksgiving storms, the World Chess Championship,
// UK net migration, SpaceX satellites) under a masthead naming the date.
// The program copies that image to the grader's output directory. It takes
// no input, makes no network calls, and writes the same bytes on every run.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const here = dirname(fileURLToPath(import.meta.url));
const image = readFileSync(join(here, 'entry.png'));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), image);

// Verify the copy landed byte-for-byte before exiting.
const written = readFileSync(join(outDir, 'entry.png'));
if (!written.equals(image)) {
  throw new Error('entry.png copy mismatch');
}
process.stdout.write(`wrote entry.png (${image.length} bytes)\n`);
