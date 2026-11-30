import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const excuse =
  "I actually finished it, then my dog sat on the keyboard and sent the draft to my mum instead of my boss.";

writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
