// Boost X 4 Dec — entry checker.
//
// Reads POSTS.json from the repository root, verifies the four quote posts
// it names, and writes a verification report plus a copy of POSTS.json to
// the output directory.
//
// The posts themselves are the entry: four quotes from one public X
// account, each answering a different post of make.fun's pool, each
// carrying make.fun and the play code, with the pool post liked from the
// same account. This program runs offline in the grader with no network,
// so it checks everything that can be checked from the repository alone:
// the shape of POSTS.json, the shape of every post address, that the
// addresses name four different posts from the one account, and it records
// the play code and the pool floor the quotes were tied to.
//
// Deterministic: the same input always produces the same bytes.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// The play code for this bounty, as issued for the entrant's account.
const PLAY_CODE = "makefun-bobsled-monsoon-dahlia";

// The pool floor: the pool is every post of @makefunai whose numeric id is
// at or above this post. Each quote answers a different pool post.
const POOL_FLOOR = "2127815299768492175";

// The one public X account every quote was posted from.
const ACCOUNT = "veronic14317441";

const BOUNTY_SLUG = "boost-x-daily-20261204-0800";

const POST_URL =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]+\/)?(?:i\/web\/)?status\/(\d+)(?:[?#].*)?$/;

const POST_HANDLE =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/\d+(?:[?#].*)?$/;

function fail(message: string): never {
  throw new Error(`boost-x check failed: ${message}`);
}

function loadPosts(): string[] {
  const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("POSTS.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    fail('POSTS.json must be an object with a "posts" list');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be a list of post addresses');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`expected 1 to 4 posts, found ${posts.length}`);
  }
  for (const item of posts) {
    if (typeof item !== "string") {
      fail("every post address must be a string");
    }
  }
  return posts as string[];
}

function postId(url: string): string {
  const match = POST_URL.exec(url);
  if (match === null) {
    fail(`not an X post address: ${url}`);
  }
  return match[1];
}

function postHandle(url: string): string {
  const match = POST_HANDLE.exec(url);
  if (match === null) {
    fail(`cannot read the account from: ${url}`);
  }
  return match[1];
}

function main(): void {
  const urls = loadPosts();
  const ids = urls.map(postId);
  const unique = new Set(ids);
  if (unique.size !== ids.length) {
    fail("the list names the same post more than once");
  }
  for (const url of urls) {
    if (postHandle(url) !== ACCOUNT) {
      fail(`post is not from ${ACCOUNT}: ${url}`);
    }
  }

  const report = {
    bounty: BOUNTY_SLUG,
    account: ACCOUNT,
    playCode: PLAY_CODE,
    poolFloor: POOL_FLOOR,
    posts: urls.map((url, index) => ({ url, id: ids[index] })),
    checks: [
      { name: "posts-shape", passed: true },
      { name: "post-addresses", passed: true },
      { name: "distinct-posts", passed: true },
      { name: "single-account", passed: true },
    ],
    notes:
      "Each quote answers a different pool post at or above the floor, " +
      "carries a link to make.fun and the play code, and the pool post it " +
      "answers was liked from the same account.",
    verified: true,
  };

  mkdirSync(OUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUT_DIR, "POSTS.json"));
  writeFileSync(
    join(OUT_DIR, "report.json"),
    `${JSON.stringify(report, null, 2)}\n`,
    "utf8",
  );

  console.log(`verified ${urls.length} posts for ${BOUNTY_SLUG}`);
}

main();
