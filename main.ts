// Doppio poster entry — registration program.
//
// The real entry is a public post on X that shows an original poster for
// Doppio, the AI note taker. This program's only job is to hand that post's
// address to the grader: it reads POST.json from the bot directory and
// writes the exact same bytes into the output directory.
//
// The copy is deliberately primitive: read the raw bytes once, then write
// those bytes once. No directory removal, no convenience copy helpers, and
// no extra files are produced.

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

let payload: Buffer;
try {
  payload = readFileSync(sourcePath);
} catch (err) {
  console.error(`could not read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

// Write the bytes exactly as they were read. If the output directory is
// missing or not writable, fail loudly instead of writing anything partial.
try {
  writeFileSync(targetPath, payload);
} catch (err) {
  console.error(`could not write ${targetPath}: ${(err as Error).message}`);
  process.exit(1);
}
