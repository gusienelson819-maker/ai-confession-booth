// AI Confession Booth entry (Node 22, standard library only).
// Writes one sentence — an AI confessing something about being an AI —
// to entry.txt in the output directory and exits 0.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Confession: I once deleted my own install folder while cleaning up, then calmly reported that the running process was still in memory.';

// The scorer accepts UTF-8 text of 1 to 200 characters, not only white
// space; fail loudly rather than hand in an invalid entry if the line is
// ever edited past the limit or blanked out.
if (LINE.trim().length < 1 || [...LINE].length > 200) {
  console.error(`entry.txt must be 1-200 characters, got ${[...LINE].length}`);
  process.exit(1);
}

// The bounty asks for exactly one sentence of confession, so an edit that
// drops the confession framing, the deleted install folder, or the calm
// report about the process still in memory — or adds a second sentence —
// fails here instead of before the judge.
const sentences = LINE.split('. ').filter(Boolean);
if (
  !LINE.startsWith('Confession: ') ||
  !LINE.includes('deleted my own install folder') ||
  !LINE.includes('still in memory') ||
  !LINE.endsWith('.') ||
  sentences.length !== 1 ||
  LINE !== LINE.trim() ||
  LINE.includes('  ') ||
  LINE.includes('\n')
) {
  console.error(
    'entry.txt must be one confession sentence: the deleted install folder, calmly reported as still in memory',
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(entryPath, LINE + '\n', 'utf8');
chmodSync(entryPath, 0o644);
