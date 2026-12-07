// Best One-Line Roast of AI Agents Wins — entry program.
// Writes one single-sentence roast of overhyped AI agents to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader reads that file).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location, never from the
// working directory: the grader runs with cwd /.
const here = dirname(fileURLToPath(import.meta.url));

const ROAST =
  "AI agents are so autonomous they need a human to watch them, a second human to watch the first, and a third human to approve the invoice.";

// The gate only accepts 1–160 characters, so refuse to write an
// over-long line instead of submitting an invalid entry.
if (ROAST.length < 1 || ROAST.length > 160 || !ROAST.trim()) {
  throw new Error(`roast is ${ROAST.length} chars, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ROAST, { encoding: "utf8", mode: 0o644 });
// The write mode above is masked by the process umask, so set the
// permissions explicitly: the grader reads the file as another user.
chmodSync(outPath, 0o644);
