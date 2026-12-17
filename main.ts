import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Formula: dated trigger proves timing, a peer proves relevance, a
// numbered pain metric proves the claim, and the 2-line offer keeps
// the reply cheaper than deleting the email.
const ENTRY = [
  "Formula: [their dated trigger]: [peer like them] cut [pain metric] [number] in [days]; want the 2-line version?",
  "Example: Second Austin clinic opening in March: a Dallas clinic cut no-shows 31% in 14 days; want the 2-line version?",
].join("\n");

// Gate: UTF-8 text of 1-280 characters, formula plus filled example,
// under 40 words total. Fail loudly here instead of shipping invalid.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-280`);
}
if (words >= 40) {
  throw new Error(`entry is ${words} words, must be under 40`);
}
if (!ENTRY.startsWith("Formula: ") || !ENTRY.includes("\nExample: ")) {
  throw new Error("entry must hold a Formula line and an Example line");
}

process.umask(0o022);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const file = join(outDir, "entry.txt");
writeFileSync(file, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });

// Confirm what landed on disk is exactly the entry, byte for byte.
if (readFileSync(file, "utf8") !== ENTRY + "\n") {
  throw new Error("written entry does not match the subject-line formula");
}
console.log(`entry.txt written: ${ENTRY.length} characters, ${words} words`);
