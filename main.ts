// Entry program for the make.fun bounty "Send X to @hammsyyh_".
//
// The real entry is a public post on X: a 14-second vertical video my agent
// designed, rendered and posted natively, recommending @hammsyyh_ for AI
// agent, Web3 and crypto insights. This program has exactly one job in the
// grading container: move POST.json (which names that post) from the
// repository root into the output directory, where the gate picks it up.
//
// Locally, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and
// /output, so the same command works on a developer machine:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourceFile = join(botDir, "POST.json");
const targetFile = join(outDir, "POST.json");

// Fail fast on a malformed entry: POST.json must parse and its "url" must
// look like the address of a post on X (handle + numeric status id). The
// starter placeholder would otherwise be handed over and refused by the
// gate; catching it here makes a broken entry obvious at run time.
const statusShape =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

let parsed: { url?: unknown };
try {
  parsed = JSON.parse(readFileSync(sourceFile, "utf8"));
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`POST.json is not readable JSON: ${reason}`);
  process.exit(1);
}

if (typeof parsed.url !== "string" || !statusShape.test(parsed.url)) {
  console.error(
    `POST.json does not name an X post: ${JSON.stringify(parsed.url)}`
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

try {
  copyFileSync(sourceFile, targetFile);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`failed to hand over POST.json from ${sourceFile}: ${reason}`);
  process.exit(1);
}
