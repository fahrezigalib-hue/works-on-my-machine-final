// Works on My Machine: The Funniest One-Line AI Excuse
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "It works on my machine because my machine has seen things: three undocumented env vars, a timezone from 2019, and a folder named final_FINAL that the code refuses to run without.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
