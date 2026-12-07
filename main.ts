// Boost-X entry program. Node 22, standard library only.
//
// The four X posts are the entry; this program does no scoring work at all.
// Its only job is to hand POSTS.json to the grader: it reads the file from
// the repository root and writes an exact copy of those same bytes under
// /output/POSTS.json, then exits 0. It runs twice and both runs must leave
// identical bytes behind, so it copies the bytes as they are and never
// re-serialises the JSON. If the file cannot be read, or it does not hold a
// posts list, the program fails loudly instead of writing anything.
//
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`cannot read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  console.error(`${sourcePath} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const posts = (parsed as { posts?: unknown } | null)?.posts;
if (!Array.isArray(posts) || posts.length === 0) {
  console.error(`${sourcePath} must hold a non-empty "posts" list`);
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\//.test(post)) {
    console.error(`${sourcePath} holds an entry that is not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, raw);
console.log(`handed ${posts.length} posts to ${targetPath}`);
