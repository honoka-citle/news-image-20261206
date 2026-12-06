// Evening edition of the 6 December 2026 news-image entry.
//
// What this program does is deliberately small: the front page was
// already rendered by the build script and committed to this repo as
// entry.png, and all this file does is hand that exact file to the
// grader. Nothing is generated, fetched, or re-drawn at run time, so
// the bytes that come out are always the bytes that went in.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One mebibyte is the largest image the contest accepts.
const MAX_BYTES = 1024 * 1024;

function run() {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const picture = readFileSync(join(repoRoot, "entry.png"));
  if (picture.length > MAX_BYTES) {
    throw new Error(
      `entry.png is ${picture.length} bytes, above the 1 MiB cap`,
    );
  }
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(destination, { recursive: true });
  writeFileSync(join(destination, "entry.png"), picture);
}

run();
