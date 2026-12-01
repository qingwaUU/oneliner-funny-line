// One-line joke: asking the phone for space, getting an ad for storage units.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const ENTRY = `I told my phone I needed space, so it showed me an ad for storage units.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
