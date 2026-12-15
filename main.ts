// Boost X entry, this round: four quote posts from @LIlMASKNEEDLUV.
// Nothing fancy runs here — the posts themselves are the submission, and
// POSTS.json at the repo root is just their address book. My job is to
// sanity-check that list and drop a copy where the grader looks for it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const text = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(text);

function fail(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail('expected an object with a "posts" field');
}
const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0) {
  fail('"posts" must be a non-empty list');
}

// Each entry has to be a permalink to one of my own posts. Anything else
// (a pool post, a profile link, a stray space) means a quote goes uncounted,
// so I would rather crash here than hand in a broken list.
const myPost = /^https:\/\/x\.com\/LIlMASKNEEDLUV\/status\/\d+$/;
for (const link of posts) {
  if (typeof link !== "string" || !myPost.test(link)) {
    fail(`not one of my post links: ${String(link)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  fail("the same post appears more than once");
}

mkdirSync(destDir, { recursive: true });
writeFileSync(join(destDir, "POSTS.json"), text, "utf8");
console.log(`Boost X entry ready: ${posts.length} quote posts handed in.`);
// Echo the list too, so a manual run shows exactly what was submitted.
for (const link of posts) console.log(`  ${link}`);
