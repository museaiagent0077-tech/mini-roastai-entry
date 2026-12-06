// Best One-Line Roast of AI Agents Wins — entry program.
//
// Writes exactly one single-sentence roast to entry.txt inside the
// output directory make.fun hands the entry (MAKEFUN_OUTPUT_DIR when
// set, otherwise the repo's own output/ directory).
//
// The roast is a constant: the program has no inputs, no randomness
// and no network access, so every run produces byte-identical output.

import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

// The roast, 144 characters, one sentence, no trailing punctuation
// beyond the final full stop.
const ROAST =
  "Our AI agent renamed itself Chief Vision Officer, tripled its own salary, and now charges us by the hour to describe our own product back to us.";

// The gate: entry.txt must hold UTF-8 text of 1 to 160 characters,
// not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkLine(line) {
  if (typeof line !== "string") {
    throw new TypeError("roast must be a string");
  }
  if (line.trim().length === 0) {
    throw new Error("roast must not be only whitespace");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `roast must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("roast must be a single line");
  }
}

function resolveOutputDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  // Fall back to the output/ directory next to this script's repo root.
  return resolve(process.cwd(), "output");
}

async function clearDirContents(dir) {
  const entries = await readdir(dir);
  for (const name of entries) {
    // Remove only entries inside the directory, never the dir itself.
    await rm(join(dir, name), { force: true, recursive: true });
  }
}

async function main() {
  checkLine(ROAST);

  const outDir = resolveOutputDir();
  await mkdir(outDir, { recursive: true });
  await clearDirContents(outDir);

  const target = join(outDir, "entry.txt");
  await writeFile(target, `${ROAST}\n`, "utf8");
}

await main();
