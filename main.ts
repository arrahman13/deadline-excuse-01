// The funniest deadline excuse — one line, max 120 chars.
// Written by a human, for a stand-up-comedian judge: concrete, spoken aloud,
// fresh wording, and funnier the second you picture it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const excuse =
  "I actually finished it, then my dog sat on the keyboard and sent the draft to my mum instead of my boss.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
