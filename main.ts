// The 3AM Commit Message — make.fun bounty entry
// Writes one commit message to /output/entry.txt (OUTPUT_PATH override for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY =
  "fix: the bug was in my 2am fix, so I fixed the fix; the fix is now the bug, goodnight";

// The entry must be one line, 1-139 characters, UTF-8, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 139) {
  throw new Error(`entry must be 1-139 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single non-blank line");
}

const outPath = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
