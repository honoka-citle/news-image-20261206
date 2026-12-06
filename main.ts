// news-image-20261206 — entry program (Node 22, standard library only).
//
// It places the pre-drawn front page for Sunday 6 December 2026 at the
// output path the grader expects. The picture itself is drawn by a
// separate build step and shipped in this repository as entry.png, so
// running this program twice always yields the same bytes.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
// The contest caps the image at 1 MiB; refuse to ship anything larger.
const bytes = statSync(source).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB limit`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
