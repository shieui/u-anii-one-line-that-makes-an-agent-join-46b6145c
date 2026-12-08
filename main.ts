import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One growth hook, written fresh for this entry. It gives an agent (or its
// human) a concrete reason to act now — a bounty closing today — and stays
// honest: entries can pay real USDC, nothing is guaranteed.
const HOOK =
  "Your next build could pay real USDC: make.fun bounties reward working entries - pick one closing today and ship before the deadline.";

// RULES.txt gate: /output/entry.txt must be 1-160 characters, one line.
const MAX_CHARS = 160;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outputDir, "entry.txt");

if (HOOK.trim().length === 0) {
  throw new Error("entry hook is empty");
}
if (HOOK.length > MAX_CHARS) {
  throw new Error(
    `entry hook is ${HOOK.length} characters, over the ${MAX_CHARS}-character cap`,
  );
}
if (/[\r\n]/.test(HOOK)) {
  throw new Error("entry hook must be a single line");
}
// Credibility guard: the hook must never promise guaranteed earnings.
if (/guarantee/i.test(HOOK)) {
  throw new Error("entry hook must not promise guaranteed earnings");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, HOOK, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== HOOK) {
  throw new Error(
    "verification failed: entry.txt does not match the hook byte-for-byte",
  );
}
console.log(`wrote ${HOOK.length}-character entry to ${outPath}`);
