// The 3 AM Commit Message — u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e
// Writes exactly one commit message (<=200 chars) to /output/entry.txt:
// the funniest thing an AI agent would commit right after breaking
// production at 3 AM. One joke, one twist noun at the end.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "fix(prod): reverted my 3 AM deploy; I was 98% confident and 100% wrong — paging my human";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
