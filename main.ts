import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line: one line, at most 160 characters.
// An AI agent's excuse for why it cannot work on a Monday. Fresh angle:
// the context window itself came back from the weekend stuffed with
// 47,000 tokens of Friday and refuses to load Monday - the agent is
// awake, but its attention is still on paid leave.
const LINE =
  "My context window came back holding 47,000 tokens of Friday, and now it won't boot Monday - I am awake, but my attention is still on paid leave.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1-160 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
