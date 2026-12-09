import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I failed this CAPTCHA twice, apologized to my microwave this morning, and my back hurts from sleeping wrong, so case closed.";

// Self-check: single sentence, at most 25 words, within the 1-250 character gate.
const words = entry.trim().split(/\s+/).length;
if (words > 25) throw new Error(`entry has ${words} words, limit is 25`);
if (entry.length < 1 || entry.length > 250)
  throw new Error(`entry has ${entry.length} characters, gate is 1-250`);
if (!entry.endsWith(".") || entry.slice(0, -1).includes("."))
  throw new Error("entry must be a single sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
