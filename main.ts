// makefun-x-reposts-02 entry (Node 22, standard library only).
// The entry is the X posts themselves: four posts from @eleenskie969, each
// quoting a different one of make.fun's newest posts on x.com/makefunai,
// each carrying a make.fun link and the play code makefun-marmot-loaf-pillow.
// POSTS.json at the repository root names them; this program copies it to
// /output/POSTS.json, where the gate reads it. Nothing else is scored.
//
// Run locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the hand-in before copying: it must parse and name at least one post.
const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as { posts?: unknown };
if (!Array.isArray(listed.posts) || listed.posts.length === 0) {
  console.error('POSTS.json names no posts — nothing to hand in.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`Could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
